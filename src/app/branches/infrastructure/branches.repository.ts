import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Branch } from '../domain/branch.model';

/** Origen de datos de sucursales (datos de ejemplo; se puede reemplazar por un API) */
@Injectable({ providedIn: 'root' })
export class BranchesRepository {
  private readonly branches: Branch[] = [
    { id: 1, name: 'Sucursal Centro', city: 'Tegucigalpa', address: 'Centro de Tegucigalpa', schedule: 'Lun a Vie 8:00 a.m. - 5:00 p.m.' },
    { id: 2, name: 'Sucursal Norte', city: 'San Pedro Sula', address: 'Zona Norte de San Pedro Sula', schedule: 'Lun a Vie 8:00 a.m. - 5:00 p.m.' },
    { id: 3, name: 'Sucursal Siguatepeque', city: 'Siguatepeque', address: 'Centro de Siguatepeque', schedule: 'Lun a Sáb 8:00 a.m. - 4:00 p.m.' }
  ];

  getAll(): Observable<Branch[]> {
    return of(this.branches);
  }
}
