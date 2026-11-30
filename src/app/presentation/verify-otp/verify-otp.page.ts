import { Component, ElementRef, OnDestroy, OnInit, QueryList, ViewChildren, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { AuthService } from '../services/auth.service';
import { getErrorMessage } from '../services/error-message';

const RESEND_SECONDS = 30;

@Component({
  selector: 'app-verify-otp',
  standalone: true,
  imports: [IonicModule],
  templateUrl: './verify-otp.page.html',
  styleUrls: ['./verify-otp.page.scss'],
})
export class VerifyOtpPage implements OnInit, OnDestroy {
  private auth = inject(AuthService);
  router = inject(Router);
  private toastCtrl = inject(ToastController);

  @ViewChildren('box') boxes!: QueryList<ElementRef<HTMLInputElement>>;

  digits: string[] = Array(6).fill('');
  seconds = RESEND_SECONDS;
  loading = false;
  private timer?: ReturnType<typeof setInterval>;

  get code() { return this.digits.join(''); }
  get complete() { return this.code.length === 6; }
  get email() { return this.auth.pendingEmail; }

  ngOnInit() {
    if (!this.email) { this.router.navigate(['/register']); return; }
    this.startTimer();
  }

  ngOnDestroy() { clearInterval(this.timer); }

  // ---- Entrada de dígitos ----
  onInput(i: number, ev: Event) {
    const input = ev.target as HTMLInputElement;
    const value = input.value.replace(/\D/g, '');
    if (value.length > 1) { this.fill(value); return; } // pegado o autocompletado
    this.digits[i] = value;
    input.value = value;
    if (value && i < 5) this.focus(i + 1);
  }

  onBackspace(i: number) {
    if (!this.digits[i] && i > 0) { this.digits[i - 1] = ''; this.focus(i - 1); }
  }

  onPaste(ev: ClipboardEvent) {
    ev.preventDefault();
    this.fill(ev.clipboardData?.getData('text') ?? '');
  }

  private fill(text: string) {
    const chars = text.replace(/\D/g, '').slice(0, 6).split('');
    this.digits = Array.from({ length: 6 }, (_, i) => chars[i] ?? '');
    this.focus(Math.min(chars.length, 5));
  }

  private focus(i: number) { this.boxes.get(i)?.nativeElement.focus(); }

  // ---- Paso 2: verificar OTP ----
  verify() {
    if (!this.complete || this.loading) return;
    this.loading = true;

    this.auth.verifyEmail({ email: this.email, code: this.code }).subscribe({
      next: () => {
        this.loading = false;
        this.showToast('Correo verificado correctamente.', 'success');
        this.auth.pendingEmail = '';
        this.router.navigate(['/login']); // ajusta a tu ruta de destino
      },
      error: (err) => {
        this.loading = false;
        this.showToast(getErrorMessage(err, 'Código inválido o vencido. Solicita uno nuevo.'), 'danger');
      },
    });
  }

  // ---- Paso 3: reenviar OTP ----
  resend() {
    if (this.seconds > 0) return;
    this.auth.resendVerificationCode(this.email).subscribe({
      next: () => {
        this.digits = Array(6).fill('');
        this.focus(0);
        this.startTimer();
        this.showToast('Te enviamos un nuevo código a tu correo.', 'success');
      },
      error: (err) => this.showToast(getErrorMessage(err, 'No se pudo reenviar el código.'), 'danger'),
    });
  }

  private startTimer() {
    clearInterval(this.timer);
    this.seconds = RESEND_SECONDS;
    this.timer = setInterval(() => {
      if (--this.seconds <= 0) clearInterval(this.timer);
    }, 1000);
  }

  private async showToast(message: string, color: 'success' | 'danger') {
    const toast = await this.toastCtrl.create({ message, color, duration: 3000, position: 'top' });
    await toast.present();
  }
}
