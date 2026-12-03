import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonInput,
  IonInputPasswordToggle,
  IonSpinner,
  ToastController,
} from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';
import { errorMessage } from '../../services/error-message';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IonContent,
    IonInput,
    IonInputPasswordToggle,
    IonButton,
    IonSpinner,
  ],
})
export class LoginPage {
  private fb = inject(FormBuilder);
  loading = false;

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastController,
  ) {}

  get email() {
    return this.form.controls.email;
  }
  get password() {
    return this.form.controls.password;
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      await this.showToast('Revisa los campos marcados antes de continuar.', 'warning');
      return;
    }

    this.loading = true;
    try {
      await this.auth.login(this.form.getRawValue());
      await this.showToast('Sesión iniciada. Tu token se guardó de forma segura.', 'success');
      await this.router.navigateByUrl('/home', { replaceUrl: true });
    } catch (err) {
      await this.showToast(errorMessage(err, 'No pudimos iniciar sesión.'), 'danger');
    } finally {
      this.loading = false;
    }
  }

  private async showToast(message: string, color: 'success' | 'danger' | 'warning') {
    const t = await this.toast.create({
      message,
      color,
      duration: 3000,
      position: 'top',
      buttons: [{ text: 'Cerrar', role: 'cancel' }],
    });
    await t.present();
  }
}
