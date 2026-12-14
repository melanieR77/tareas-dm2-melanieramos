import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  constructor(private http: HttpClient) {}

  /** POST /api/Auth/logout (sin body) */
  logout(): Observable<unknown> {
    return this.http.post(`${environment.apiUrl}/Auth/logout`, null);
  }
}
