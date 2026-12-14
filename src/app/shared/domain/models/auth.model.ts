export interface LoginRequest {
  email: string;
  password: string;
}

/** Respuesta de POST /api/Auth/login */
export interface LoginResponse {
  uid: string;
  email: string;
  displayName: string;
  idToken: string;
  refreshToken: string;
  expiresAtUtc: string;
}
