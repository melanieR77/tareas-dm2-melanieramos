import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';
import { GeoPoint } from '../domain/branch.model';

@Injectable({ providedIn: 'root' })
export class LocationService {
  /** Última posición conocida; se conserva mientras la app esté abierta */
  lastPosition: GeoPoint | null = null;

  /** Pide permisos (en el celular) y devuelve la ubicación actual */
  async getCurrent(): Promise<GeoPoint> {
    if (Capacitor.isNativePlatform()) {
      let perm = await Geolocation.checkPermissions();
      if (perm.location !== 'granted') {
        perm = await Geolocation.requestPermissions();
      }
      if (perm.location !== 'granted') {
        throw new Error('permission-denied');
      }
    }
    const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 15000 });
    this.lastPosition = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: pos.coords.accuracy };
    return this.lastPosition;
  }
}
