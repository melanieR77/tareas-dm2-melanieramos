/** Sucursal tal como la devuelve GET /api/branches */
export interface Branch {
  id: string;
  name: string;
  city: string;
  lat: number;
  lng: number;
}

export interface GeoPoint {
  lat: number;
  lng: number;
  accuracy: number;
}
