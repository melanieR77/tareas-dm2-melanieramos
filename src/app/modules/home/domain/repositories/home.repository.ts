import { Observable } from 'rxjs';
import { Account } from '../entities/account.entity';
import { Transaction } from '../entities/transaction.entity';

export abstract class HomeRepository {
  abstract getAccount(): Observable<Account>;
  abstract getTransactions(): Observable<Transaction[]>;
}
