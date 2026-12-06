import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Branch } from '../../domain/entities/branch.entity';
import { BranchRepository } from '../../domain/repositories/branch.repository';

@Injectable()
export class BranchMockRepository extends BranchRepository {
  getBranches(): Observable<Branch[]> {
    return of([
      { id: 1, name: 'Sucursal Tegucigalpa', address: 'Blvd. Morazán, Tegucigalpa', schedule: 'Lun a Vie 8:00 - 17:00' },
      { id: 2, name: 'Sucursal San Pedro Sula', address: 'Av. Circunvalación, San Pedro Sula', schedule: 'Lun a Sáb 8:00 - 18:00' },
      { id: 3, name: 'Sucursal Siguatepeque', address: 'Centro, Siguatepeque, Comayagua', schedule: 'Lun a Vie 8:00 - 16:00' },
    ]);
  }
}
