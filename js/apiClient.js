// apiClient.js
// Clase encargada de hablar con la API externa de clima (Open-Meteo).
// No sabe nada de "lugares" ni de estadísticas: solo pide datos y los entrega.

class ApiClient {
  constructor(urlBase = "https://api.open-meteo.com/v1/forecast") {
    this.urlBase = urlBase;
  }

  // Pide clima actual + pronóstico de 7 días para una coordenada.
  async obtenerClima(lat, lon) {
    const url =
      `${this.urlBase}?latitude=${lat}&longitude=${lon}` +
      `&current_weather=true` +
      `&daily=temperature_2m_max,temperature_2m_min,weathercode` +
      `&timezone=auto`;

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error("La API de clima no respondió correctamente.");
    }

    const datos = await respuesta.json();
    return datos;
  }

  // Traduce el "weathercode" (código WMO) de Open-Meteo a un estado
  // simple, en español, para mantener la misma idea del Módulo 4.
  static traducirEstado(codigo) {
    if (codigo === 0) {
      return "Soleado";
    }
    if ([1, 2, 3, 45, 48].includes(codigo)) {
      return "Nublado";
    }
    if ([71, 73, 75, 77, 85, 86].includes(codigo)) {
      return "Nevado";
    }
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(codigo)) {
      return "Lluvioso";
    }
    return "Nublado";
  }
}
