import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { SecureStorageService } from './secure-storage.service';

const API_URL = 'https://ceutec-wallet-api.azurewebsites.net/api/auth';

export interface Credentials {
  email: string;
  password: string;
}

export interface Session {
  token: string;
  uid: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = 'token';
  private readonly UID_KEY = 'uid';

  constructor(private http: HttpClient, private storage: SecureStorageService) {}

  /** POST /api/auth/login y guarda token + uid cifrados en Preferences. */
  async login(credentials: Credentials): Promise<Session> {
    const res = await firstValueFrom(this.http.post<any>(`${API_URL}/login`, credentials));

    const token = this.pick(res, ['token', 'accessToken', 'access_token', 'jwt']);
    const uid = this.pick(res, ['uid', 'userId', 'user_id', 'id']);

    if (!token) {
      throw new Error('La respuesta del servidor no incluyó un token.');
    }

    await this.storage.set(this.TOKEN_KEY, token);
    await this.storage.set(this.UID_KEY, uid ?? '');
    return { token, uid: uid ?? '' };
  }

  /** POST /api/auth/register (mismo formato que login). */
  async register(credentials: Credentials): Promise<void> {
    await firstValueFrom(this.http.post<any>(`${API_URL}/register`, credentials));
  }

  async logout(): Promise<void> {
    await this.storage.remove(this.TOKEN_KEY);
    await this.storage.remove(this.UID_KEY);
  }

  getToken(): Promise<string | null> {
    return this.storage.get(this.TOKEN_KEY);
  }

  getUid(): Promise<string | null> {
    return this.storage.get(this.UID_KEY);
  }

  async isAuthenticated(): Promise<boolean> {
    return !!(await this.getToken());
  }

  /** Busca un campo en la raíz de la respuesta, en `data` o en `user`. */
  private pick(res: any, names: string[]): string | null {
    const sources = [res, res?.data, res?.user, res?.data?.user];
    for (const src of sources) {
      if (!src || typeof src !== 'object') continue;
      for (const n of names) {
        if (src[n] !== undefined && src[n] !== null && src[n] !== '') return String(src[n]);
      }
    }
    return null;
  }
}
