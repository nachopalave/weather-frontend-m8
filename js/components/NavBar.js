// NavBar.js
// Barra de navegación: muestra distinto contenido según si hay
// un usuario logueado o no (lee el estado desde Vuex).

const NavBarComponent = {
  computed: {
    isAuthenticated() {
      return this.$store.state.isAuthenticated;
    },

    usuario() {
      return this.$store.state.usuario;
    },

    unidad() {
      return this.$store.state.unidadPreferida;
    }
  },

  methods: {
    cerrarSesion() {
      this.$store.dispatch("logout");
      this.$router.push("/");
    },

    cambiarUnidad(unidad) {
      this.$store.dispatch("cambiarUnidad", unidad);
    }
  },

  template: `
    <nav id="nav-usuario">
      <router-link to="/">Inicio</router-link>
      <router-link v-if="isAuthenticated" to="/favoritos">Mis favoritos</router-link>

      <span class="selector-unidad">
        <button
          type="button"
          :class="{ activo: unidad === 'C' }"
          @click="cambiarUnidad('C')"
        >°C</button>
        <button
          type="button"
          :class="{ activo: unidad === 'F' }"
          @click="cambiarUnidad('F')"
        >°F</button>
      </span>

      <span v-if="isAuthenticated" class="nav-usuario-info">
        Hola, {{ usuario.nombre }}
        <button @click="cerrarSesion">Cerrar sesión</button>
      </span>

      <router-link v-else to="/login">Iniciar sesión</router-link>
    </nav>
  `
};
