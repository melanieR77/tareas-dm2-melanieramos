import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { PushNotifications, Token, PushNotificationSchema, ActionPerformed } from '@capacitor/push-notifications';
import { ToastController } from '@ionic/angular/standalone';
import { UserService } from './user-service';

@Injectable({ providedIn: 'root' })
export class PushNotificationService {
  private initialized = false;

  constructor(private userService: UserService, private toast: ToastController) {}

  /** Llamar DESPUÉS de iniciar sesión (el PUT del token necesita el Bearer token) */
  async init(): Promise<void> {
    if (!Capacitor.isNativePlatform() || this.initialized) {
      return; // En navegador no hay push nativo
    }
    this.initialized = true;

    // 1. Permisos (Android 13+ muestra el diálogo de POST_NOTIFICATIONS)
    let perm = await PushNotifications.checkPermissions();
    if (perm.receive === 'prompt' || perm.receive === 'prompt-with-rationale') {
      perm = await PushNotifications.requestPermissions();
    }
    if (perm.receive !== 'granted') {
      console.warn('Permiso de notificaciones denegado');
      this.initialized = false;
      return;
    }

    // 2. Listeners (antes de register)
    await PushNotifications.addListener('registration', (token: Token) => {
      console.log('FCM token:', token.value);
      this.userService.saveFcmToken(token.value).subscribe({
        next: () => console.log('FCM token guardado en el API'),
        error: err => console.error('Error guardando FCM token', err)
      });
    });

    await PushNotifications.addListener('registrationError', err => {
      console.error('Error registrando push', err);
    });

    // App abierta (foreground): Android no la muestra sola, mostramos un toast
    await PushNotifications.addListener('pushNotificationReceived', async (n: PushNotificationSchema) => {
      const t = await this.toast.create({
        header: n.title,
        message: n.body,
        duration: 5000,
        position: 'top'
      });
      await t.present();
    });

    // El usuario tocó la notificación
    await PushNotifications.addListener('pushNotificationActionPerformed', (a: ActionPerformed) => {
      console.log('Notificación tocada', a.notification);
    });

    // 3. Registrar en FCM -> dispara el evento 'registration'
    await PushNotifications.register();
  }
}
