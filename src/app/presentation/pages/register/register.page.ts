import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonCheckbox, IonContent, IonIcon, IonInput } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { User } from '../../../domain/entities/user.interface';
import { RegisterUserUseCase } from '../../../application/use-cases/register-user.use-case';
import {
  EMAIL_PATTERN,
  ONLY_NUMBERS_PATTERN,
  STRONG_PASSWORD_PATTERN,
} from '../../validators/form-patterns';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonInput, IonButton, IonIcon, IonCheckbox],
})
export class RegisterPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly registerUserUseCase = inject(RegisterUserUseCase);

  isPasswordVisible = false;

  readonly registerForm = this.formBuilder.nonNullable.group({
    fullName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(STRONG_PASSWORD_PATTERN),
      ],
    ],
    phoneNumber: [
      '',
      [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(ONLY_NUMBERS_PATTERN),
      ],
    ],
    acceptedTerms: [false, [Validators.requiredTrue]],
  });

  constructor() {
    addIcons({ eyeOutline, eyeOffOutline });
  }

  // ---------- Getters para encapsular los errores del formulario ----------
  get fullNameError(): string | null {
    const control = this.registerForm.controls.fullName;
    if (!control.touched) return null;
    if (control.hasError('required')) return 'El nombre es requerido';
    return null;
  }

  get emailError(): string | null {
    const control = this.registerForm.controls.email;
    if (!control.touched) return null;
    if (control.hasError('required')) return 'El correo es requerido';
    if (control.hasError('pattern')) return 'El formato del correo no es válido';
    return null;
  }

  get passwordError(): string | null {
    const control = this.registerForm.controls.password;
    if (!control.touched) return null;
    if (control.hasError('required')) return 'La contraseña es requerida';
    if (control.hasError('minlength')) return 'Mínimo 6 caracteres';
    if (control.hasError('pattern'))
      return 'Debe tener una minúscula, una mayúscula, un número y un carácter especial';
    return null;
  }

  get phoneNumberError(): string | null {
    const control = this.registerForm.controls.phoneNumber;
    if (!control.touched) return null;
    if (control.hasError('required')) return 'El teléfono es requerido';
    if (control.hasError('minlength')) return 'Mínimo 8 dígitos';
    if (control.hasError('pattern')) return 'Solo se permiten números';
    return null;
  }

  get hasFullNameError(): boolean { return !!this.fullNameError; }
  get hasEmailError(): boolean { return !!this.emailError; }
  get hasPasswordError(): boolean { return !!this.passwordError; }
  get hasPhoneNumberError(): boolean { return !!this.phoneNumberError; }

  togglePasswordVisibility(): void {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { acceptedTerms, ...userData } = this.registerForm.getRawValue();
    const newUser: User = userData;

    this.registerUserUseCase.execute(newUser).subscribe(() => {
      this.router.navigate(['/verify-email'], {
        state: { email: newUser.email },
      });
    });
  }
}
