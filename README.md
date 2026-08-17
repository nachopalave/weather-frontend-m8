# App de Clima – Módulo 8 (Portafolio final)

## Descripción

SPA en Vue 3 que muestra el clima actual y el pronóstico semanal de seis ciudades del mundo (Temuco, Santiago, Tokio, Londres, Nueva York y París), usando datos reales de una API externa. Incluye estadísticas semanales, alertas meteorológicas simples, manejo de estado global con Vuex, y un sistema básico de usuarios (registro, login y favoritos).

Esta es la versión final del proyecto, integrando lo construido en los módulos anteriores (HTML/CSS, JS con clases, consumo de API, Vue, Vue Router y Vuex).

## Repositorio

https://github.com/nachopalave/weather-frontend-m8

## Cómo ejecutar el proyecto en local

Este proyecto usa **Vue 3, Vue Router y Vuex vía CDN**, sin Vue CLI ni paso de build (no requiere `npm install`).

**Requisitos:** un navegador y, para evitar problemas de CORS, un servidor local simple (por ejemplo `npx serve`, que necesita tener Node.js instalado, o la extensión "Live Server" de VS Code).

Pasos:

1. Descomprimir el proyecto.
2. Desde la carpeta del proyecto, levantar un servidor local. Ejemplo con Node.js instalado:
   ```
   npx serve
   ```
   o usar la extensión "Live Server" de VS Code sobre `index.html`.
3. Abrir la dirección que entregue el servidor (ej. `http://localhost:3000`) en el navegador.
4. Para probar el login, usar `ignacio@correo.com` / `1234`, o crear una cuenta nueva desde `/registro`.

No se necesita API key ni archivo `.env`: la API de clima usada es gratuita y no requiere autenticación (ver más abajo).

## Rutas principales

| Ruta | Descripción |
|------|-------------|
| `/` | Home: listado de lugares con su clima actual (obtenido desde la API). |
| `/lugar/:id` | Detalle de un lugar: pronóstico de 7 días, estadísticas de la semana y alertas. |
| `/login` | Inicio de sesión. |
| `/registro` | Alta de un usuario simulado. |
| `/favoritos` | Ruta privada (requiere login): lugares favoritos del usuario. |

## Funcionalidades clave

**API usada:** [Open-Meteo](https://open-meteo.com) (https://api.open-meteo.com/v1/forecast), gratuita y sin API key. Entrega el clima actual y el pronóstico de 7 días (temperaturas máxima/mínima y código de estado del tiempo) según latitud/longitud de cada lugar.

**Estado global (Vuex, `js/store.js`):**
- `usuario` / `isAuthenticated`: sesión del usuario logueado.
- `lugares`, `cargandoLugares`, `errorLugares`: lista de lugares de la Home y su estado de carga/error.
- `lugarActual`, `cargandoDetalle`, `errorDetalle`: lugar seleccionado (con pronóstico, estadísticas y alertas ya calculados) y su estado de carga/error.
- `unidadPreferida`: unidad de temperatura preferida (°C/°F), seleccionable desde la barra de navegación. Si el usuario está logueado, se guarda también en sus preferencias.

**Estadísticas semanales:** por cada lugar, se calcula la temperatura mínima, máxima, el promedio y el conteo de días según tipo de clima (soleado, nublado, lluvioso, nevado), en `js/weatherApp.js`.

**Alertas meteorológicas:** generadas con reglas simples a partir de las estadísticas: alerta de calor si el promedio semanal supera los 25°C, y alerta de semana lluviosa si hay 3 o más días con lluvia en el pronóstico.

**Manejo de errores:** mensajes de "Cargando..." y de error al consultar la API en Home y Detalle, y mensajes de error en los formularios de login/registro.

**Sistema de usuarios:** sin backend real, se valida contra un arreglo de usuarios simulados (`USUARIOS_MOCK` en `js/store.js`). El registro agrega un usuario nuevo a ese mismo arreglo (solo en memoria, mientras la página está abierta).

Usuario de prueba: `ignacio@correo.com` / `1234`

## Estructura del proyecto

```
index.html
css/
  styles.css
js/
  data.js               -> datos base de los lugares (id, nombre, coordenadas)
  apiClient.js          -> clase ApiClient: consumo de la API de clima
  weatherApp.js         -> clase WeatherApp: lugares, estadísticas y alertas
  store.js              -> store de Vuex: usuarios mock, auth, clima y unidad
  state.js              -> instancias compartidas de ApiClient y WeatherApp
  components/
    Home.js              -> vista Inicio (listado de lugares)
    Detalle.js            -> vista Detalle (pronóstico, estadísticas, alertas)
    Login.js              -> vista Login
    Registro.js           -> vista Registro
    Favoritos.js          -> vista privada de favoritos
    NavBar.js             -> barra de navegación (sesión y unidad de temperatura)
  router.js             -> configuración de Vue Router (incluye ruta protegida)
  app.js                -> creación y montaje de la app, registro de store y router
```
