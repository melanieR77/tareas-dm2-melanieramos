# CEUTEC Wallet — Tarea 6

Ionic + Angular + Capacitor: login con correo/contraseña, token cifrado en Preferences, Guards, Toast, ícono y Splash Screen.

## Correr localmente
Requisitos: Node 22+ y npm.

```bash
npm install
npm start            # http://localhost:4200  (ng serve)
```

> En el navegador la API puede bloquear CORS; en el dispositivo/emulador funciona con normalidad.

## Android / iOS
```bash
npm run build
npx cap sync
npx cap open android   # Android Studio
npx cap open ios       # Xcode (solo macOS)
```

## Regenerar ícono y splash
Fuentes en `assets/` (icon-only, icon-foreground, icon-background, splash, splash-dark, 1024 y 2732 px):
```bash
npx capacitor-assets generate --android --ios --iconBackgroundColor '#0E2347' --splashBackgroundColor '#0E2347' --splashBackgroundColorDark '#081530'
```

## Estructura clave
- `src/app/services/auth.service.ts` — POST `/api/auth/login`, guarda token y uid.
- `src/app/services/secure-storage.service.ts` — AES (crypto-js) sobre `@capacitor/preferences`.
- `src/app/guards/auth.guard.ts` — `authGuard` (rutas privadas) y `publicGuard` (login/registro).
- `src/app/pages/{login,register,home}` — pantallas.
