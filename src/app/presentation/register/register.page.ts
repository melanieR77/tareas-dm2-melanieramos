import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { AuthService } from '../services/auth.service';
import { getErrorMessage } from '../services/error-message';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [IonicModule, ReactiveFormsModule],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  loading = false;
  showPassword = false;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    phoneNumber: ['', [Validators.required, Validators.pattern(/^\+?\d{8,15}$/)]],
    accepted: [false, Validators.requiredTrue],
  });

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.showToast('Revisa los campos del formulario y acepta los términos.', 'warning');
      return;
    }

    const { accepted, ...payload } = this.form.getRawValue();
    this.loading = true;

    this.auth.register(payload).subscribe({
      next: () => {
        this.loading = false;
        this.auth.pendingEmail = payload.email;
        this.showToast('Cuenta creada. Te enviamos un código OTP a tu correo.', 'success');
        this.router.navigate(['/verify-otp']);
      },
      error: (err) => {
        this.loading = false;
        this.showToast(getErrorMessage(err, 'No se pudo crear la cuenta.'), 'danger');
      },
    });
  }

  private async showToast(message: string, color: 'success' | 'danger' | 'warning') {
    const toast = await this.toastCtrl.create({ message, color, duration: 3000, position: 'top' });
    await toast.present();
  }
}
