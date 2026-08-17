// state.js
// Instancias compartidas entre los componentes de la SPA.
// Se crean una sola vez acá para que Home y Detalle usen el mismo
// ApiClient y la misma WeatherApp (misma idea que app.js en el Módulo 5).

const apiClient = new ApiClient();
const weatherApp = new WeatherApp(apiClient, LUGARES_BASE);
