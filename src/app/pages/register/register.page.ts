import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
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

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const p = group.get('password')?.value;
  const c = group.get('confirm')?.value;
  return p && c && p !== c ? { mismatch: true } : null;
}

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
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
export class RegisterPage {
  private fb = inject(FormBuilder);
  loading = false;

  form = this.fb.nonNullable.group(
    {
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm: ['', [Validators.required]],
    },
    { validators: passwordsMatch },
  );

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
  get confirm() {
    return this.form.controls.confirm;
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      await this.showToast('Revisa los campos marcados antes de continuar.', 'warning');
      return;
    }

    this.loading = true;
    try {
      const { email, password } = this.form.getRawValue();
      await this.auth.register({ email, password });
      await this.showToast('Cuenta creada. Ahora inicia sesión.', 'success');
      await this.router.navigateByUrl('/login', { replaceUrl: true });
    } catch (err) {
      await this.showToast(errorMessage(err, 'No pudimos crear tu cuenta.'), 'danger');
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
