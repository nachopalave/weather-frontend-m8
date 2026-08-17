// router.js
// Configuración de Vue Router: define las rutas de la SPA.
// La ruta /favoritos es "privada": revisa el estado de Vuex antes
// de dejar entrar (guard con beforeEnter).

const routes = [
  { path: "/", name: "home", component: HomeComponent },
  { path: "/lugar/:id", name: "detalle", component: DetalleComponent, props: true },
  { path: "/login", name: "login", component: LoginComponent },
  { path: "/registro", name: "registro", component: RegistroComponent },
  {
    path: "/favoritos",
    name: "favoritos",
    component: FavoritosComponent,
    beforeEnter: (to, from, next) => {
      if (store.state.isAuthenticated) {
        next();
      } else {
        next("/login");
      }
    }
  }
];

const router = VueRouter.createRouter({
  history: VueRouter.createWebHashHistory(),
  routes
});
