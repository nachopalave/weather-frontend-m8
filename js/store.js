// store.js
// Store de Vuex: estado global de la app.
// Guarda el usuario autenticado (sin backend real: se valida contra un
// arreglo de usuarios simulados), la lista de lugares con su clima actual,
// el lugar seleccionado con su pronóstico/estadísticas/alertas, las
// banderas de carga y error de cada pantalla, y la unidad de temperatura
// preferida (°C/°F).

// "Base de datos" simulada de usuarios. Cada uno tiene sus lugares
// favoritos (ids de LUGARES_BASE, ver data.js) y sus preferencias.
const USUARIOS_MOCK = [
  {
    email: "ignacio@correo.com",
    password: "1234",
    nombre: "Ignacio",
    preferencias: { unidad: "C" },
    favoritos: [1, 3, 5]
  },
  {
    email: "ana@correo.com",
    password: "abcd",
    nombre: "Ana",
    preferencias: { unidad: "F" },
    favoritos: [2, 4]
  }
];

const store = Vuex.createStore({
  state() {
    return {
      // ---- Usuario / sesión ----
      usuario: null,
      isAuthenticated: false,

      // ---- Preferencia global de unidad de temperatura ----
      unidadPreferida: "C",

      // ---- Home: lista de lugares con clima actual ----
      lugares: [],
      cargandoLugares: false,
      errorLugares: false,

      // ---- Detalle: lugar seleccionado con su pronóstico ----
      lugarActual: null,
      cargandoDetalle: false,
      errorDetalle: false
    };
  },

  mutations: {
    LOGIN_SUCCESS(state, usuario) {
      state.usuario = usuario;
      state.isAuthenticated = true;
      // Al iniciar sesión, la unidad global pasa a ser la del usuario.
      state.unidadPreferida = usuario.preferencias.unidad;
    },

    LOGOUT(state) {
      state.usuario = null;
      state.isAuthenticated = false;
    },

    ACTUALIZAR_PREFERENCIAS(state, preferencias) {
      state.usuario.preferencias = {
        ...state.usuario.preferencias,
        ...preferencias
      };
    },

    SET_UNIDAD(state, unidad) {
      state.unidadPreferida = unidad;
    },

    SET_LUGARES(state, lugares) {
      state.lugares = lugares;
    },

    SET_CARGANDO_LUGARES(state, valor) {
      state.cargandoLugares = valor;
    },

    SET_ERROR_LUGARES(state, valor) {
      state.errorLugares = valor;
    },

    SET_LUGAR_ACTUAL(state, lugar) {
      state.lugarActual = lugar;
    },

    SET_CARGANDO_DETALLE(state, valor) {
      state.cargandoDetalle = valor;
    },

    SET_ERROR_DETALLE(state, valor) {
      state.errorDetalle = valor;
    }
  },

  actions: {
    // Simula una llamada async de login (como si fuera una API real).
    login({ commit }, { email, password }) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const encontrado = USUARIOS_MOCK.find(
            (usuario) => usuario.email === email && usuario.password === password
          );

          if (!encontrado) {
            reject(new Error("Usuario o contraseña incorrectos"));
            return;
          }

          const usuarioSesion = {
            nombre: encontrado.nombre,
            email: encontrado.email,
            preferencias: encontrado.preferencias,
            favoritos: encontrado.favoritos
          };

          commit("LOGIN_SUCCESS", usuarioSesion);
          resolve(usuarioSesion);
        }, 400);
      });
    },

    logout({ commit }) {
      commit("LOGOUT");
    },

    actualizarPreferencias({ commit }, preferencias) {
      commit("ACTUALIZAR_PREFERENCIAS", preferencias);
    },

    // Cambia la unidad de temperatura global (°C / °F).
    // Si hay sesión iniciada, también guarda la preferencia en el usuario.
    cambiarUnidad({ commit, state }, unidad) {
      commit("SET_UNIDAD", unidad);
      if (state.isAuthenticated) {
        commit("ACTUALIZAR_PREFERENCIAS", { unidad });
      }
    },

    // ---- Home: pide el clima actual de todos los lugares a la API ----
    async cargarLugares({ commit }) {
      commit("SET_CARGANDO_LUGARES", true);
      commit("SET_ERROR_LUGARES", false);

      try {
        const lugares = await weatherApp.cargarLugares();
        commit("SET_LUGARES", lugares);
      } catch (error) {
        commit("SET_ERROR_LUGARES", true);
      } finally {
        commit("SET_CARGANDO_LUGARES", false);
      }
    },

    // ---- Detalle: pide pronóstico, calcula estadísticas y alertas ----
    async cargarDetalleLugar({ commit }, id) {
      commit("SET_CARGANDO_DETALLE", true);
      commit("SET_ERROR_DETALLE", false);
      commit("SET_LUGAR_ACTUAL", null);

      try {
        const resultado = await weatherApp.cargarDetalleLugar(id);

        if (!resultado) {
          commit("SET_ERROR_DETALLE", true);
          return;
        }

        const estadisticas = weatherApp.calcularEstadisticas(resultado.pronosticoSemanal);
        const alertas = weatherApp.generarAlertas(estadisticas);

        commit("SET_LUGAR_ACTUAL", { ...resultado, estadisticas, alertas });
      } catch (error) {
        commit("SET_ERROR_DETALLE", true);
      } finally {
        commit("SET_CARGANDO_DETALLE", false);
      }
    }
  }
});
