import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, from, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environment';

/**
 * Interceptor: agrega "Authorization: Bearer <idToken>" a los requests
 * que van hacia nuestro API (los que requieren token).
 * Si el API responde 401, cierra la sesión local y vuelve al login.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Solo requests hacia nuestro API (Cloudinary no lleva token)
  if (!req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }

  const auth = inject(AuthService);
  const router = inject(Router);
  const isLogin = req.url.endsWith('/Auth/login');

  return from(auth.getToken()).pipe(
    switchMap(token => {
      const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
      return next(authReq);
    }),
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && !isLogin) {
        auth.logout().then(() => router.navigateByUrl('/login', { replaceUrl: true }));
      }
      return throwError(() => err);
    })
  );
};
