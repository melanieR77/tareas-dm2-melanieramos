import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Transaction } from '../entities/transaction.entity';
import { HomeRepository } from '../repositories/home.repository';

@Injectable()
export class GetTransactionsUseCase {
  private repository = inject(HomeRepository);

  execute(): Observable<Transaction[]> {
    return this.repository.getTransactions();
  }
}
