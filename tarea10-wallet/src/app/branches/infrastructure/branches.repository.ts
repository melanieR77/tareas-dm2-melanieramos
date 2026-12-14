import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Branch } from '../domain/branch.model';

@Injectable({ providedIn: 'root' })
export class BranchesRepository {
  constructor(private http: HttpClient) {}

  /** GET /api/branches */
  getAll(): Observable<Branch[]> {
    return this.http.get<Branch[]>(`${environment.apiUrl}/branches`);
  }
}
