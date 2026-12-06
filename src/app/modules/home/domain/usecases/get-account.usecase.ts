import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Account } from '../entities/account.entity';
import { HomeRepository } from '../repositories/home.repository';

@Injectable()
export class GetAccountUseCase {
  private repository = inject(HomeRepository);

  execute(): Observable<Account> {
    return this.repository.getAccount();
  }
}
