import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonInput, IonButton, IonText, IonSpinner
} from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonInput, IonButton, IonText, IonSpinner],
  template: `
    <ion-header>
      <ion-toolbar color="primary"><ion-title>Wallet App</ion-title></ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <h2>Iniciar sesión</h2>
      <ion-item>
        <ion-input label="Correo" labelPlacement="floating" type="email" [(ngModel)]="email"></ion-input>
      </ion-item>
      <ion-item>
        <ion-input label="Contraseña" labelPlacement="floating" type="password" [(ngModel)]="password"></ion-input>
      </ion-item>
      @if (error) { <ion-text color="danger"><p>{{ error }}</p></ion-text> }
      <ion-button expand="block" class="ion-margin-top" (click)="login()" [disabled]="loading">
        @if (loading) { <ion-spinner name="dots"></ion-spinner> } @else { Entrar }
      </ion-button>
    </ion-content>
  `
})
export class LoginPage {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  async login() {
    this.loading = true;
    this.error = '';
    try {
      await this.auth.login(this.email.trim(), this.password);
      await this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
    } catch (e: any) {
      this.error = 'No se pudo iniciar sesión: ' + (e?.error?.detail ?? e?.error?.title ?? e?.message ?? 'error');
    } finally {
      this.loading = false;
    }
  }
}
