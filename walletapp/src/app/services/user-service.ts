import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { UpdateUserRequest, User } from '../models/user.model';
import { FcmTokenRequest } from '../models/fcm-token.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private url = `${environment.apiUrl}/users/me`;

  constructor(private http: HttpClient) {}

  /** GET /api/users/me */
  getMe(): Observable<User> {
    return this.http.get<User>(this.url);
  }

  /** PUT /api/users/me  (name, phoneNumber, dni, imageProfile) */
  updateMe(body: UpdateUserRequest): Observable<unknown> {
    return this.http.put(this.url, body);
  }

  /** PUT /api/users/me/fcm-token */
  saveFcmToken(fcmToken: string): Observable<unknown> {
    const body: FcmTokenRequest = { fcmToken };
    return this.http.put(`${this.url}/fcm-token`, body);
  }
}
