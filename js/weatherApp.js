// weatherApp.js
// Clase principal de la app: gestiona los lugares, pide los datos a la API
// (a través de un ApiClient) y calcula estadísticas y alertas.
// No toca el DOM directamente; eso lo hace app.js.

const NOMBRES_DIA = [
  "Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"
];

// Convierte una temperatura (siempre guardada en °C) a la unidad
// preferida por el usuario, para mostrarla en pantalla. No redondea:
// eso lo decide quien la muestra (algunos valores van con decimales).
function convertirTemperatura(celsius, unidad) {
  if (unidad === "F") {
    return (celsius * 9) / 5 + 32;
  }
  return celsius;
}

class WeatherApp {
  constructor(apiClient, lugaresBase = []) {
    this.apiClient = apiClient;
    this.lugaresBase = lugaresBase;
    this.lugares = [];
  }

  // ---------- Home: carga el clima actual de todos los lugares ----------
  async cargarLugares() {
    const pedidos = this.lugaresBase.map(async (base) => {
      const datos = await this.apiClient.obtenerClima(base.lat, base.lon);

      return {
        ...base,
        tempActual: Math.round(datos.current_weather.temperature),
        estadoActual: ApiClient.traducirEstado(datos.current_weather.weathercode)
      };
    });

    this.lugares = await Promise.all(pedidos);
    return this.lugares;
  }

  // ---------- Detalle: carga clima actual + pronóstico de un lugar ----------
  async cargarDetalleLugar(id) {
    const base = this.lugaresBase.find((lugar) => lugar.id === id);
    if (!base) {
      return null;
    }

    const datos = await this.apiClient.obtenerClima(base.lat, base.lon);

    const pronosticoSemanal = datos.daily.time.map((fechaISO, indice) => ({
      dia: this.formatearDia(fechaISO, indice),
      min: Math.round(datos.daily.temperature_2m_min[indice]),
      max: Math.round(datos.daily.temperature_2m_max[indice]),
      estado: ApiClient.traducirEstado(datos.daily.weathercode[indice])
    }));

    return {
      ...base,
      tempActual: Math.round(datos.current_weather.temperature),
      estadoActual: ApiClient.traducirEstado(datos.current_weather.weathercode),
      pronosticoSemanal
    };
  }

  // Primer día del pronóstico = "Hoy"; el resto, nombre del día de la semana.
  formatearDia(fechaISO, indice) {
    if (indice === 0) {
      return "Hoy";
    }
    const fecha = new Date(`${fechaISO}T00:00:00`);
    return NOMBRES_DIA[fecha.getDay()];
  }

  // ---------- Estadísticas de la semana (misma lógica del Módulo 4) ----------
  calcularEstadisticas(pronosticoSemanal) {
    let sumaMin = 0;
    let sumaMax = 0;
    let tempMinima = pronosticoSemanal[0].min;
    let tempMaxima = pronosticoSemanal[0].max;
    const conteoEstados = {};

    for (const dia of pronosticoSemanal) {
      sumaMin += dia.min;
      sumaMax += dia.max;

      if (dia.min < tempMinima) {
        tempMinima = dia.min;
      }
      if (dia.max > tempMaxima) {
        tempMaxima = dia.max;
      }

      conteoEstados[dia.estado] = (conteoEstados[dia.estado] || 0) + 1;
    }

    const cantidadDias = pronosticoSemanal.length;
    const promedioMin = sumaMin / cantidadDias;
    const promedioMax = sumaMax / cantidadDias;
    const promedioGeneral = (promedioMin + promedioMax) / 2;

    let estadoPredominante = "";
    let mayorConteo = 0;
    for (const estado in conteoEstados) {
      if (conteoEstados[estado] > mayorConteo) {
        mayorConteo = conteoEstados[estado];
        estadoPredominante = estado;
      }
    }

    const resumenes = {
      Soleado: "Semana mayormente soleada.",
      Lluvioso: "Semana fría con varias lluvias.",
      Nublado: "Semana mayormente nublada.",
      Nevado: "Semana con nieve en varios días."
    };
    const resumen = resumenes[estadoPredominante] || "Semana con clima variable.";

    return {
      tempMinima,
      tempMaxima,
      promedio: Math.round(promedioGeneral * 10) / 10,
      conteoEstados,
      resumen
    };
  }

  // ---------- Alertas de clima, según reglas simples ----------
  generarAlertas(estadisticas, opciones = {}) {
    const { umbralCalor = 25, diasLluviaAlerta = 3 } = opciones;
    const alertas = [];

    if (estadisticas.promedio > umbralCalor) {
      alertas.push(`Alerta de calor: promedio semanal de ${estadisticas.promedio}°C.`);
    }

    const diasLluvia = estadisticas.conteoEstados["Lluvioso"] || 0;
    if (diasLluvia >= diasLluviaAlerta) {
      alertas.push(`Semana lluviosa: ${diasLluvia} día(s) con lluvia en el pronóstico.`);
    }

    if (alertas.length === 0) {
      alertas.push("Sin alertas relevantes para esta semana.");
    }

    return alertas;
  }
}
