import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../shared/infrastructure/auth.service';

/** Caso de uso: POST /Auth/logout (sin body) y borrar la sesión local */
@Injectable({ providedIn: 'root' })
export class LogoutUseCase {
  constructor(private auth: AuthService) {}

  async execute(): Promise<void> {
    try {
      await firstValueFrom(this.auth.logoutRequest());
    } catch (e) {
      console.error('Error en logout del API', e);
    }
    await this.auth.clearSession();
  }
}
