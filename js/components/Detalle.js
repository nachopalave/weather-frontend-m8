// Detalle.js
// Componente de la vista Detalle: pronóstico de 7 días, estadísticas y
// alertas del lugar seleccionado. El "id" llega como prop desde la ruta
// dinámica /lugar/:id (ver router.js). Todo el estado (lugar, carga,
// error) vive en el store de Vuex; este componente solo lo lee y
// dispara la acción que lo carga.

const DetalleComponent = {
  props: ["id"],

  computed: {
    lugar() {
      return this.$store.state.lugarActual;
    },

    cargando() {
      return this.$store.state.cargandoDetalle;
    },

    error() {
      return this.$store.state.errorDetalle;
    },

    unidad() {
      return this.$store.state.unidadPreferida;
    },

    estadisticas() {
      return this.lugar ? this.lugar.estadisticas : null;
    },

    alertas() {
      return this.lugar ? this.lugar.alertas : [];
    }
  },

  methods: {
    formatTemp(tempC) {
      return Math.round(convertirTemperatura(tempC, this.unidad));
    },

    // El promedio se muestra con un decimal (ej: 18.5°C).
    formatPromedio(tempC) {
      return Math.round(convertirTemperatura(tempC, this.unidad) * 10) / 10;
    },

    volver() {
      this.$router.push("/");
    }
  },

  mounted() {
    this.$store.dispatch("cargarDetalleLugar", Number(this.id));
  },

  template: `
    <section id="vista-detalle">
      <button id="btn-volver" @click="volver">&larr; Volver</button>

      <p v-if="cargando" class="estado">Cargando pronóstico...</p>
      <p v-else-if="error" class="estado">Error al cargar los datos. Intenta nuevamente.</p>

      <div v-else-if="lugar" id="contenido-detalle">
        <h2>{{ lugar.nombre }}</h2>
        <p class="temp-actual-detalle">{{ formatTemp(lugar.tempActual) }}°{{ unidad }} - {{ lugar.estadoActual }}</p>

        <h3>Pronóstico de la semana</h3>
        <div class="lista-pronostico">
          <div
            v-for="dia in lugar.pronosticoSemanal"
            :key="dia.dia"
            class="card-dia"
          >
            <p class="nombre-dia">{{ dia.dia }}</p>
            <p class="estado-dia">{{ dia.estado }}</p>
            <p class="temp-dia">{{ formatTemp(dia.min) }}° / {{ formatTemp(dia.max) }}°</p>
          </div>
        </div>

        <h3>Estadísticas de la semana</h3>
        <div class="estadisticas">
          <p>Mínima: {{ formatTemp(estadisticas.tempMinima) }}°{{ unidad }}</p>
          <p>Máxima: {{ formatTemp(estadisticas.tempMaxima) }}°{{ unidad }}</p>
          <p>Promedio: {{ formatPromedio(estadisticas.promedio) }}°{{ unidad }}</p>
          <ul class="lista-conteo">
            <li v-for="(cantidad, estado) in estadisticas.conteoEstados" :key="estado">
              {{ estado }}: {{ cantidad }} día(s)
            </li>
          </ul>
          <p class="resumen">{{ estadisticas.resumen }}</p>
        </div>

        <h3>Alertas de clima</h3>
        <ul class="lista-alertas">
          <li v-for="(alerta, index) in alertas" :key="index">{{ alerta }}</li>
        </ul>
      </div>
    </section>
  `
};
