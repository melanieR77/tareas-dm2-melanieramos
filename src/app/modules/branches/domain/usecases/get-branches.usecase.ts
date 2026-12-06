import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Branch } from '../entities/branch.entity';
import { BranchRepository } from '../repositories/branch.repository';

@Injectable()
export class GetBranchesUseCase {
  private repository = inject(BranchRepository);

  execute(): Observable<Branch[]> {
    return this.repository.getBranches();
  }
}
