import { HttpErrorResponse } from '@angular/common/http';

/** Traduce errores HTTP a un mensaje claro para el usuario. */
export function errorMessage(err: unknown, fallback: string): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) return 'Sin conexión con el servidor. Revisa tu internet.';
    const body = err.error;
    const serverMsg =
      typeof body === 'string' ? body : body?.message || body?.error || body?.title || null;
    if (serverMsg && typeof serverMsg === 'string') return serverMsg;
    if (err.status === 400 || err.status === 401) return 'Correo o contraseña incorrectos.';
    if (err.status === 404) return 'El servicio no está disponible.';
    if (err.status >= 500) return 'El servidor tuvo un problema. Intenta más tarde.';
  }
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}
