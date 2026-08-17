// Login.js
// Componente de la vista Login: formulario de correo/contraseña.
// Si el login sale bien, el usuario queda guardado en Vuex y se
// redirige a Home. Si falla, se muestra un mensaje de error.

const LoginComponent = {
  data() {
    return {
      email: "",
      password: "",
      error: "",
      enviando: false
    };
  },

  methods: {
    async enviar() {
      this.error = "";
      this.enviando = true;

      try {
        await this.$store.dispatch("login", {
          email: this.email,
          password: this.password
        });
        this.$router.push("/");
      } catch (error) {
        this.error = error.message;
      } finally {
        this.enviando = false;
      }
    }
  },

  template: `
    <section id="vista-login">
      <h2>Iniciar sesión</h2>

      <form class="form-auth" @submit.prevent="enviar">
        <p v-if="error" class="error-login">{{ error }}</p>

        <label for="login-email">Correo</label>
        <input id="login-email" type="email" v-model="email" required />

        <label for="login-password">Contraseña</label>
        <input id="login-password" type="password" v-model="password" required />

        <button type="submit" :disabled="enviando">
          {{ enviando ? "Ingresando..." : "Ingresar" }}
        </button>
      </form>

      <p class="link-secundario">
        ¿No tienes cuenta? <router-link to="/registro">Regístrate</router-link>
      </p>

      <p class="link-secundario ayuda-mock">
        Usuario de prueba: ignacio@correo.com / 1234
      </p>
    </section>
  `
};
