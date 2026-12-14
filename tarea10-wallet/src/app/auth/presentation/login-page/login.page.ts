import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonItem, IonInput, IonButton, IonText, IonSpinner
} from '@ionic/angular/standalone';
import { AuthService } from '../../../shared/infrastructure/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, IonContent, IonItem, IonInput, IonButton, IonText, IonSpinner],
  template: `
    <ion-content class="ion-padding">
      <div class="box">
        <h1>Wallet App</h1>
        <p class="muted">Inicia sesión para continuar</p>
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
      </div>
    </ion-content>
  `,
  styles: [`
    .box { max-width: 420px; margin: 12vh auto 0; }
    h1 { font-weight: 700; color: #26067f; }
    .muted { color: #8b8b8b; }
  `]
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
      await this.router.navigateByUrl('/tabs/branches', { replaceUrl: true });
    } catch (e: any) {
      this.error = 'No se pudo iniciar sesión: ' + (e?.error?.detail ?? e?.error?.title ?? e?.message ?? 'error');
    } finally {
      this.loading = false;
    }
  }
}
