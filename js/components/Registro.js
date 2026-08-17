// Registro.js
// Componente de la vista Registro: crea un usuario simulado nuevo
// (se guarda solo en memoria, en USUARIOS_MOCK) y luego inicia sesión
// automáticamente con ese usuario.

const RegistroComponent = {
  data() {
    return {
      nombre: "",
      email: "",
      password: "",
      error: "",
      enviando: false
    };
  },

  methods: {
    async enviar() {
      this.error = "";

      if (!this.nombre || !this.email || !this.password) {
        this.error = "Completa todos los campos.";
        return;
      }

      const yaExiste = USUARIOS_MOCK.some(
        (usuario) => usuario.email === this.email
      );

      if (yaExiste) {
        this.error = "Ya existe una cuenta con ese correo.";
        return;
      }

      USUARIOS_MOCK.push({
        email: this.email,
        password: this.password,
        nombre: this.nombre,
        preferencias: { unidad: "C" },
        favoritos: []
      });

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
    <section id="vista-registro">
      <h2>Crear cuenta</h2>

      <form class="form-auth" @submit.prevent="enviar">
        <p v-if="error" class="error-login">{{ error }}</p>

        <label for="registro-nombre">Nombre</label>
        <input id="registro-nombre" type="text" v-model="nombre" required />

        <label for="registro-email">Correo</label>
        <input id="registro-email" type="email" v-model="email" required />

        <label for="registro-password">Contraseña</label>
        <input id="registro-password" type="password" v-model="password" required />

        <button type="submit" :disabled="enviando">
          {{ enviando ? "Creando cuenta..." : "Crear cuenta" }}
        </button>
      </form>

      <p class="link-secundario">
        ¿Ya tienes cuenta? <router-link to="/login">Inicia sesión</router-link>
      </p>
    </section>
  `
};
