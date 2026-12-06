# Tareas DM2 - Tarea 7: Tabs, Guard y Home Screen

Ionic + Angular (standalone) con Tabs protegidos por un Guard.

## Correr el proyecto
```bash
npm install -g @ionic/cli   # si no lo tienes
npm install
ionic serve                 # o: npm start
```
Abre http://localhost:4200 e inicia sesión con cualquier correo y contraseña.

## Estructura
- `src/app/shared/guards/auth.guard.ts`: Guard que bloquea `tabs/*` sin sesión.
- `src/app/tabs/tabs.routes.ts`: rutas `tabs/home`, `tabs/branches`, `tabs/profile`.
- `src/app/modules/{home,branches,profile}`: cada módulo con `domain`, `data` y `presentation` (Clean Architecture).
- `src/app/modules/auth`: login simple para probar el Guard.
