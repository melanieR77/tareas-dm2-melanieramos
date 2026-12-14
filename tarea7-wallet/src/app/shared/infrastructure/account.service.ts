import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Account } from '../domain/models/account.model';

@Injectable({ providedIn: 'root' })
export class AccountService {
  constructor(private http: HttpClient) {}

  /** GET /api/users/me/account */
  getAccount(): Observable<Account> {
    return this.http.get<Account>(`${environment.apiUrl}/users/me/account`);
  }
}
