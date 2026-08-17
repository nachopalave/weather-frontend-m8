// app.js
// Punto de entrada de la SPA: crea la app de Vue, registra el
// componente NavBar, el router y el store, y monta todo en
// el div#app de index.html.

const app = Vue.createApp({
  components: {
    NavBar: NavBarComponent
  }
});

app.use(router);
app.use(store);
app.mount("#app");
