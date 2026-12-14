import { Injectable } from '@angular/core';
import { LocationService } from '../infrastructure/location.service';
import { GeoPoint } from './branch.model';

@Injectable({ providedIn: 'root' })
export class GetCurrentLocationUseCase {
  constructor(private location: LocationService) {}

  execute(): Promise<GeoPoint> {
    return this.location.getCurrent();
  }

  /** Última posición conocida (para no perderla al cambiar de tab) */
  last(): GeoPoint | null {
    return this.location.lastPosition;
  }
}
