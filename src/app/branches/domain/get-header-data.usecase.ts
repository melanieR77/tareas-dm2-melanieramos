import { Injectable } from '@angular/core';
import { Observable, catchError, forkJoin, map, of } from 'rxjs';
import { UserService } from '../../shared/infrastructure/user.service';
import { AccountService } from '../../shared/infrastructure/account.service';

export interface HeaderData {
  name: string;
  imageProfile?: string;
  balance: number;
  currency: string;
}

/** Datos de la barra superior del mapa (saldo y avatar) */
@Injectable({ providedIn: 'root' })
export class GetHeaderDataUseCase {
  constructor(private users: UserService, private accounts: AccountService) {}

  execute(): Observable<HeaderData | null> {
    return forkJoin({ user: this.users.getMe(), account: this.accounts.getAccount() }).pipe(
      map(({ user, account }) => ({
        name: user.name,
        imageProfile: user.imageProfile,
        balance: account.balance,
        currency: account.currency
      })),
      catchError(() => of(null))
    );
  }
}
