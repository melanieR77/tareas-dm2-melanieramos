import { Injectable } from '@angular/core';

export interface SessionUser {
  name: string;
  email: string;
}

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

/**
 * Manejo de sesión simple basado en localStorage.
 * Reemplaza `login` por la llamada real a tu API si ya la tienes.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  }

  getUser(): SessionUser | null {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  }

  login(email: string, password: string): boolean {
    if (!email.trim() || !password.trim()) {
      return false;
    }
    const name = email.split('@')[0];
    const user: SessionUser = {
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email: email.trim(),
    };
    localStorage.setItem(TOKEN_KEY, 'demo-token');
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return true;
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}
