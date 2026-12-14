# Tarea #9 – Cloudinary y Cámara (Ionic + Angular + Capacitor, Android)

Incluye la Tarea 8 (interceptor, push) + Tarea 9 (tab Perfil).

## 1. Requisitos (una sola vez)
Node.js 20/22, Git, Android Studio (con SDK), Ionic CLI (`npm i -g @ionic/cli`).

## 2. Descomprimir y preparar
1. Descomprime `walletapp-tarea9.zip`.
2. Copia tu `google-services.json` en `walletapp/android/app/google-services.json`.
3. Terminal dentro de la carpeta `walletapp`:
   npm install
   npm run build
   npx cap sync android
   npx cap open android

## 3. Probar en el navegador (para capturas rápidas)
   npm start      ->  http://localhost:4200  (F12 -> modo móvil)
En el navegador la cámara usa una ventana de pwa-elements y la galería un selector de archivos.

## 4. Probar en el celular
Android Studio -> selecciona tu celular -> Run. En Perfil toca la foto -> "Tomar una foto" o "Elegir de galería" -> Guardar.

## 5. Qué hace
- Toca el avatar: cámara/galería (@capacitor/camera).
- Guardar: sube la foto a Cloudinary (cloud `dpjnpwnex`, preset `d-movil-2`, carpeta `users_profile`),
  y envía PUT /api/users/me con { name, phoneNumber, dni, imageProfile }.
- Cerrar sesión: POST /api/Auth/logout (sin body) y vuelve al login.

## 6. Subir a GitHub (rama tarea-nueve)
   git checkout -b tarea-nueve
   git add .
   git commit -m "Tarea 9: Cloudinary y camara"
   git push -u origin tarea-nueve
