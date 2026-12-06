import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Account } from '../../domain/entities/account.entity';
import { Transaction } from '../../domain/entities/transaction.entity';
import { HomeRepository } from '../../domain/repositories/home.repository';

/** Implementación con datos de ejemplo. Cámbiala por una que consuma tu API. */
@Injectable()
export class HomeMockRepository extends HomeRepository {
  getAccount(): Observable<Account> {
    return of({ ownerName: 'Christian', currency: 'HNL', balance: 14235.34 });
  }

  getTransactions(): Observable<Transaction[]> {
    const today = new Date();
    today.setHours(12, 32, 0, 0);

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(2, 12, 0, 0);

    const older = new Date(today.getFullYear() - 1, 7, 24, 13, 53);

    return of([
      { id: 1, title: 'Walmart', kind: 'walmart', amount: -35.23, date: today },
      { id: 2, title: 'Depósito', kind: 'deposit', amount: 430.0, date: yesterday },
      { id: 3, title: 'Netflix', kind: 'netflix', amount: -13.0, date: older },
    ]);
  }
}
