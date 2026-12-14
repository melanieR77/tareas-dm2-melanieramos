# Tarea - Visualización de Ubicación del Cliente (Google Maps + Geolocation)

- Tab Sucursales (primera pestaña): mapa de Google, marcador de tu ubicación y sucursales de GET /api/branches
- Permisos de ubicación con @capacitor/geolocation
- Spinner mientras carga el mapa y el GPS; el mapa se mantiene al cambiar de tab

Probar:   npm install  ->  npm start
Android:  npm run build  ->  npx cap sync android  ->  npx cap open android
API Key:  src/environments/environment.ts -> googleMapsApiKey
