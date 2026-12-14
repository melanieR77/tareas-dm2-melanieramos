import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../infrastructure/auth.service';

/** Impide entrar a las rutas del Tabs si el usuario no ha iniciado sesión */
export const authGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return (await auth.isLoggedIn()) ? true : router.createUrlTree(['/login']);
};
