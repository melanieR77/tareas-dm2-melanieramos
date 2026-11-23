# WalletApp - Tarea 4 (Firebase Cloud Messaging + Capacitor)

- App ID / Bundle ID: `com.dmovil2.walletapp` (capacitor.config.ts, Android e iOS)
- Plataformas: `/android` e `/ios` agregadas con `npx cap add android` / `npx cap add ios`
- Firebase: unicamente Cloud Messaging (`@capacitor-firebase/messaging` + `firebase`)

## Uso
```bash
npm install
npm run build
npx cap sync
npx cap open android   # o: npx cap open ios
```

## Pendiente (requiere tu cuenta de Firebase)
1. Crear el proyecto en https://console.firebase.google.com
2. Android: descargar `google-services.json` -> `android/app/`
3. iOS: descargar `GoogleService-Info.plist` -> agregar al target App en Xcode
4. iOS: activar capabilities "Push Notifications" y "Background Modes > Remote notifications"
