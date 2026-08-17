// data.js
// Datos base de los lugares: solo lo que NO cambia (id, nombre, coordenadas).
// El clima actual, el pronóstico y las estadísticas ya no están fijos acá:
// se obtienen desde la API a través de la clase WeatherApp.

const LUGARES_BASE = [
  { id: 1, nombre: "Temuco", lat: -38.7359, lon: -72.5904 },
  { id: 2, nombre: "Santiago", lat: -33.4489, lon: -70.6693 },
  { id: 3, nombre: "Tokio", lat: 35.6762, lon: 139.6503 },
  { id: 4, nombre: "Londres", lat: 51.5074, lon: -0.1278 },
  { id: 5, nombre: "Nueva York", lat: 40.7128, lon: -74.0060 },
  { id: 6, nombre: "París", lat: 48.8566, lon: 2.3522 }
];
