import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BranchesRepository } from '../infrastructure/branches.repository';
import { Branch } from './branch.model';

@Injectable({ providedIn: 'root' })
export class GetBranchesUseCase {
  constructor(private repository: BranchesRepository) {}

  execute(): Observable<Branch[]> {
    return this.repository.getAll();
  }
}
