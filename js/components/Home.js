// Home.js
// Componente de la vista Inicio: lista de lugares con su clima actual.
// Los lugares, el estado de carga/error y la unidad de temperatura ahora
// viven en el store de Vuex (ver store.js). Este componente solo los lee
// y dispara la acción que los carga desde la API.
// Incluye la interacción extra: búsqueda de lugar por nombre (v-model).

const HomeComponent = {
  data() {
    return {
      busqueda: ""
    };
  },

  computed: {
    lugares() {
      return this.$store.state.lugares;
    },

    cargando() {
      return this.$store.state.cargandoLugares;
    },

    error() {
      return this.$store.state.errorLugares;
    },

    unidad() {
      return this.$store.state.unidadPreferida;
    },

    // Filtra los lugares según lo escrito en el buscador.
    lugaresFiltrados() {
      const texto = this.busqueda.trim().toLowerCase();

      if (!texto) {
        return this.lugares;
      }

      return this.lugares.filter((lugar) =>
        lugar.nombre.toLowerCase().includes(texto)
      );
    }
  },

  methods: {
    formatTemp(tempC) {
      return Math.round(convertirTemperatura(tempC, this.unidad));
    },

    irADetalle(id) {
      this.$router.push(`/lugar/${id}`);
    }
  },

  mounted() {
    this.$store.dispatch("cargarLugares");
  },

  template: `
    <section id="vista-inicio">
      <div class="buscador">
        <input
          type="text"
          v-model="busqueda"
          class="input-busqueda"
          placeholder="Buscar lugar por nombre..."
        />
      </div>

      <p v-if="cargando" class="estado">Cargando lugares...</p>
      <p v-else-if="error" class="estado">Error al cargar los datos. Intenta nuevamente.</p>

      <div v-else>
        <div id="lista-lugares">
          <div
            v-for="lugar in lugaresFiltrados"
            :key="lugar.id"
            class="card-lugar"
            @click="irADetalle(lugar.id)"
          >
            <h3>{{ lugar.nombre }}</h3>
            <p class="temp-actual">{{ formatTemp(lugar.tempActual) }}°{{ unidad }}</p>
            <p class="estado-actual">{{ lugar.estadoActual }}</p>
          </div>
        </div>

        <p v-if="lugaresFiltrados.length === 0" class="sin-resultados">
          No se encontró ningún lugar con ese nombre.
        </p>
      </div>
    </section>
  `
};
