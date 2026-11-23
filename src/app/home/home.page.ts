import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonText,
} from '@ionic/angular/standalone';
import { Capacitor } from '@capacitor/core';
import { FirebaseMessaging } from '@capacitor-firebase/messaging';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonText],
  template: `
    <ion-header>
      <ion-toolbar><ion-title>WalletApp</ion-title></ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <ion-button expand="block" (click)="initPush()">Activar notificaciones</ion-button>
      <ion-text><p>{{ status }}</p></ion-text>
      <ion-text color="medium"><p style="word-break: break-all">{{ token }}</p></ion-text>
    </ion-content>
  `,
})
export class HomePage {
  status = '';
  token = '';

  async initPush() {
    if (!Capacitor.isNativePlatform()) {
      this.status = 'Ejecuta la app en Android o iOS para obtener el token FCM.';
      return;
    }
    const perm = await FirebaseMessaging.requestPermissions();
    if (perm.receive === 'granted') {
      const { token } = await FirebaseMessaging.getToken();
      this.token = token;
      this.status = 'Token FCM obtenido:';
    } else {
      this.status = 'Permiso de notificaciones denegado.';
    }
  }
}
