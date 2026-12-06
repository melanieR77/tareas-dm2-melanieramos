import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonInput, IonButton } from '@ionic/angular/standalone';
import { AuthService } from '../../../../../shared/services/auth.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.html',
  styleUrls: ['./login-page.scss'],
  imports: [FormsModule, IonContent, IonInput, IonButton],
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  error = '';

  signIn(): void {
    if (this.authService.login(this.email, this.password)) {
      this.error = '';
      this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
    } else {
      this.error = 'Ingresa tu correo y tu contraseña.';
    }
  }
}
