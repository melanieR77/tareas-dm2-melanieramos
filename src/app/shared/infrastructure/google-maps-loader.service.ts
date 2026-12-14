import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

/** Carga el SDK (JavaScript API) de Google Maps una sola vez */
@Injectable({ providedIn: 'root' })
export class GoogleMapsLoader {
  private promise?: Promise<void>;

  load(): Promise<void> {
    if ((window as any).google?.maps) return Promise.resolve();
    if (this.promise) return this.promise;

    this.promise = new Promise<void>((resolve, reject) => {
      const callbackName = '__googleMapsReady';
      (window as any)[callbackName] = () => resolve();
      (window as any).gm_authFailure = () => reject(new Error('API Key de Google Maps rechazada'));

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${environment.googleMapsApiKey}&callback=${callbackName}&language=es`;
      script.async = true;
      script.defer = true;
      script.onerror = () => {
        this.promise = undefined;
        reject(new Error('No se pudo cargar Google Maps'));
      };
      document.head.appendChild(script);
    });
    return this.promise;
  }
}
