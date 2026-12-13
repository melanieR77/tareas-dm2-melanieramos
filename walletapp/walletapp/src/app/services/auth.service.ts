import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut, Auth } from 'firebase/auth';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth: Auth;

  constructor() {
    const app = initializeApp(environment.FIREBASE_CONFIG);
    this.auth = getAuth(app);
  }

  async login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(this.auth, email, password);
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }

  /** Espera a que Firebase restaure la sesión y dice si hay usuario */
  async isLoggedIn(): Promise<boolean> {
    await this.auth.authStateReady();
    return !!this.auth.currentUser;
  }

  /** Devuelve el ID token vigente (Firebase lo renueva solo si expiró) */
  async getToken(): Promise<string | null> {
    await this.auth.authStateReady();
    return this.auth.currentUser ? this.auth.currentUser.getIdToken() : null;
  }
}
