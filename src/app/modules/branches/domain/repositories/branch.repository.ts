import { Observable } from 'rxjs';
import { Branch } from '../entities/branch.entity';

export abstract class BranchRepository {
  abstract getBranches(): Observable<Branch[]>;
}
