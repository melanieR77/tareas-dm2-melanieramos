import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse } from '../domain/models/auth.model';

const STORAGE_KEY = 'wallet_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private session: LoginResponse | null = null;

  constructor(private http: HttpClient) {
    this.session = this.read();
  }

  /** POST /api/Auth/login -> guarda idToken, refreshToken y expiresAtUtc */
  async login(email: string, password: string): Promise<LoginResponse> {
    const body: LoginRequest = { email, password };
    const res = await firstValueFrom(this.http.post<LoginResponse>(`${environment.apiUrl}/Auth/login`, body));
    this.session = res;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(res)); } catch { /* sin storage */ }
    return res;
  }

  /** POST /api/Auth/logout (sin body) */
  logoutRequest() {
    return this.http.post(`${environment.apiUrl}/Auth/logout`, null);
  }

  /** Borra la sesión local */
  async clearSession(): Promise<void> {
    this.session = null;
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* sin storage */ }
  }

  async isLoggedIn(): Promise<boolean> {
    return !!(await this.getToken());
  }

  /** idToken vigente, o null si no hay sesión o ya venció */
  async getToken(): Promise<string | null> {
    if (!this.session) return null;
    const expires = new Date(this.session.expiresAtUtc).getTime();
    if (!isNaN(expires) && expires - 30_000 < Date.now()) {
      await this.clearSession();
      return null;
    }
    return this.session.idToken;
  }

  private read(): LoginResponse | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as LoginResponse) : null;
    } catch {
      return null;
    }
  }
}
