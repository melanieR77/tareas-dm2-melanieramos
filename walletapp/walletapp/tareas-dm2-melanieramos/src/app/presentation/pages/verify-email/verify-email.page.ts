import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonInput } from '@ionic/angular';
import { VerifyEmailUseCase } from '../../../application/use-cases/verify-email.use-case';
import { ONLY_NUMBERS_PATTERN } from '../../validators/form-patterns';

@Component({
  selector: 'app-verify-email',
  templateUrl: './verify-email.page.html',
  styleUrls: ['./verify-email.page.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonInput, IonButton],
})
export class VerifyEmailPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly verifyEmailUseCase = inject(VerifyEmailUseCase);

  readonly maskedEmail = this.maskEmail(
    this.router.getCurrentNavigation()?.extras.state?.['email'] ?? ''
  );

  readonly verificationForm = this.formBuilder.nonNullable.group({
    verificationCode: [
      '',
      [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(6),
        Validators.pattern(ONLY_NUMBERS_PATTERN),
      ],
    ],
  });

  // ---------- Getters para encapsular los errores del formulario ----------
  get verificationCodeError(): string | null {
    const control = this.verificationForm.controls.verificationCode;
    if (!control.touched) return null;
    if (control.hasError('required')) return 'El código es requerido';
    if (control.hasError('minlength')) return 'El código debe tener 6 dígitos';
    if (control.hasError('pattern')) return 'Solo se permiten números';
    return null;
  }

  get hasVerificationCodeError(): boolean {
    return !!this.verificationCodeError;
  }

  onVerify(): void {
    if (this.verificationForm.invalid) {
      this.verificationForm.markAllAsTouched();
      return;
    }

    const { verificationCode } = this.verificationForm.getRawValue();
    this.verifyEmailUseCase.execute(verificationCode).subscribe((isValid) => {
      if (isValid) this.router.navigate(['/home']);
    });
  }

  private maskEmail(email: string): string {
    const [localPart, domain] = email.split('@');
    if (!localPart || !domain) return email;
    const hiddenChars = '*'.repeat(Math.max(localPart.length - 2, 1));
    return `${localPart[0]}${hiddenChars}${localPart.slice(-1)}@${domain}`;
  }
}
