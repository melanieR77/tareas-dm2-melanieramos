import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, from, switchMap, throwError } from 'rxjs';
import { AuthService } from '../infrastructure/auth.service';
import { environment } from '../../../environments/environment';

/** Agrega "Authorization: Bearer <idToken>" a los requests del API. Si responde 401, vuelve al login. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }
  const auth = inject(AuthService);
  const router = inject(Router);
  const isLogin = req.url.endsWith('/Auth/login');

  return from(auth.getToken()).pipe(
    switchMap(token => next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req)),
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && !isLogin) {
        auth.clearSession().then(() => router.navigateByUrl('/login', { replaceUrl: true }));
      }
      return throwError(() => err);
    })
  );
};
