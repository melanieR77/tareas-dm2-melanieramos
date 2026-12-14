import { Injectable } from '@angular/core';
import { Observable, forkJoin } from 'rxjs';
import { UserService } from '../../shared/infrastructure/user.service';
import { AccountService } from '../../shared/infrastructure/account.service';
import { HomeData } from './home-data.model';

/** Caso de uso: obtiene el usuario y su cuenta (saldo + movimientos) */
@Injectable({ providedIn: 'root' })
export class GetHomeDataUseCase {
  constructor(private users: UserService, private accounts: AccountService) {}

  execute(): Observable<HomeData> {
    return forkJoin({ user: this.users.getMe(), account: this.accounts.getAccount() });
  }
}
