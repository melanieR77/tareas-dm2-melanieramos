# Tarea #8 – Interceptors y Push Notifications (Ionic + Angular + Capacitor, Android)

appId: `com.dmovil2.walletapp`

## 1. Requisitos (instalar una sola vez)
1. Node.js 20 o 22 LTS  -> https://nodejs.org
2. Git                  -> https://git-scm.com
3. Android Studio       -> https://developer.android.com/studio (instala también Android SDK y un emulador con **Google Play**, o usa tu celular con Depuración USB)
4. Ionic CLI:  `npm install -g @ionic/cli`

## 2. Descargar google-services.json
1. Descárgalo del enlace de la tarea en Canvas.
2. Cópialo en: `android/app/google-services.json`
   (Debe decir `"package_name": "com.dmovil2.walletapp"`.)

## 3. Instalar y compilar
```bash
cd walletapp
npm install
npm run build          # genera la carpeta www/
npx cap sync android   # copia www/ y plugins al proyecto Android
npx cap open android   # abre Android Studio
```
En Android Studio espera que termine el "Gradle Sync" y presiona ▶ Run (emulador con Google Play o celular físico).

Cada vez que cambies código: `npm run build && npx cap sync android` y vuelve a ejecutar.

## 4. Subir a GitHub (rama tarea-ocho)
Dentro de tu repositorio anterior (copia aquí estos archivos/carpetas, o clona tu repo y pega el contenido):
```bash
git checkout -b tarea-ocho
git add .
git commit -m "Tarea 8: interceptor, servicios y push notifications"
git push -u origin tarea-ocho
```

## 5. Configurar Firebase (para enviar la notificación de prueba)
El proyecto Firebase `dm2-q4-2026` ya lo creó tu profesor; el `google-services.json` ya trae todo lo que la app necesita.
Para **ver** la notificación en tu celular:
1. Inicia sesión en la app (usuario/contraseña que usas en el API). Al entrar al Home se piden permisos (acepta "Permitir") y se guarda el token con `PUT /users/me/fcm-token`.
2. Mira el token en Android Studio -> Logcat, filtra por `FCM token`.
3. Para probar, si tienes acceso a la consola: https://console.firebase.google.com -> proyecto dm2-q4-2026 -> Engage -> **Messaging** -> *Create your first campaign* -> *Firebase Notification messages* -> escribe título y texto -> *Send test message* -> pega el token -> Test.
   (Si no tienes acceso al proyecto, el profesor enviará la notificación al iniciar sesión; solo necesitas que el token se haya guardado.)
4. Toma las capturas: con la app **cerrada o en segundo plano** la notificación aparece en la barra y en la pantalla de bloqueo (como el ejemplo de la tarea). Con la app **abierta** se muestra un toast.

## 6. Qué hace cada archivo
- `src/environments/environment.ts` -> `apiUrl` y `FIREBASE_CONFIG`
- `src/app/models/*.ts` -> interfaces (User, Account, Movement, FcmTokenRequest)
- `src/app/interceptors/auth.interceptor.ts` -> agrega `Authorization: Bearer <token>` a los requests del API
- `src/app/services/auth.service.ts` -> login con Firebase Auth y obtención del token
- `src/app/services/user-service.ts` -> `GET /users/me` y `PUT /users/me/fcm-token`
- `src/app/services/account-service.ts` -> `GET /users/me/account`
- `src/app/services/push-notification.service.ts` -> permisos, registro FCM y listeners
- `src/app/pages/home` -> muestra nombre, saldo y movimientos; inicia el push
- `android/app/src/main/AndroidManifest.xml` -> permisos INTERNET y POST_NOTIFICATIONS

## 7. Problemas comunes
- **No llega el token / no hay notificaciones**: falta `google-services.json` en `android/app/`, o el emulador no tiene Google Play.
- **Android 13+ no pide permiso**: desinstala la app y vuelve a instalar (o Ajustes -> Apps -> Notificaciones -> activar).
- **Error 401 en el API**: el token no se está enviando; revisa que hayas iniciado sesión. Si en tu tarea anterior el login era distinto (propio token), cambia solo `getToken()` en `auth.service.ts`.
- **Cambié algo y no se refleja**: ejecuta `npm run build && npx cap sync android`.
- **iOS (opcional)**: `npm i @capacitor/ios && npx cap add ios`, en Xcode agrega las capabilities *Push Notifications* y *Background Modes -> Remote notifications*, y sube tu APNs key en Firebase.
