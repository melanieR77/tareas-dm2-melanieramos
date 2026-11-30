import { HttpErrorResponse } from '@angular/common/http';

/** Extrae un mensaje legible de un error del API. */
export function getErrorMessage(err: HttpErrorResponse, fallback: string): string {
  if (err.status === 0) return 'No hay conexión con el servidor.';
  const body = err.error;
  if (typeof body === 'string' && body.trim()) return body;
  return body?.message || body?.title || body?.error || fallback;
}
