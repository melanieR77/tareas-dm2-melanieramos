import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

const API = 'https://ceutec-wallet-api.azurewebsites.net/api/auth';

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
}

export interface VerifyEmailRequest {
  email: string;
  code: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  // Correo con el que se está registrando (se comparte entre pantallas)
  pendingEmail = '';

  register(data: RegisterRequest): Observable<any> {
    return this.http.post(`${API}/register`, data);
  }

  verifyEmail(data: VerifyEmailRequest): Observable<any> {
    return this.http.post(`${API}/verify-email`, data);
  }

  resendVerificationCode(email: string): Observable<any> {
    return this.http.post(`${API}/resend-verification-code`, { email });
  }
}
