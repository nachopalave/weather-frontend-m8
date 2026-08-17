// Favoritos.js
// Componente de la vista Favoritos: SOLO se puede ver logueado
// (la protección de la ruta está en router.js). Muestra los lugares
// favoritos y las preferencias del usuario, leídos desde Vuex.

const FavoritosComponent = {
  computed: {
    usuario() {
      return this.$store.state.usuario;
    },

    unidad() {
      return this.$store.state.unidadPreferida;
    },

    lugaresFavoritos() {
      if (!this.usuario) {
        return [];
      }
      return LUGARES_BASE.filter((lugar) =>
        this.usuario.favoritos.includes(lugar.id)
      );
    }
  },

  methods: {
    irADetalle(id) {
      this.$router.push(`/lugar/${id}`);
    }
  },

  template: `
    <section id="vista-favoritos">
      <h2>Mis lugares favoritos</h2>
      <p class="preferencias-usuario">
        Hola {{ usuario.nombre }}, tu unidad preferida es °{{ unidad }}.
      </p>

      <p v-if="lugaresFavoritos.length === 0" class="estado">
        Todavía no tienes lugares favoritos guardados.
      </p>

      <div v-else id="lista-lugares">
        <div
          v-for="lugar in lugaresFavoritos"
          :key="lugar.id"
          class="card-lugar"
          @click="irADetalle(lugar.id)"
        >
          <h3>{{ lugar.nombre }}</h3>
        </div>
      </div>
    </section>
  `
};
