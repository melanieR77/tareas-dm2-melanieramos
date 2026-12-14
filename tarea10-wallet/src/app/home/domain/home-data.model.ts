import { Account } from '../../shared/domain/models/account.model';
import { User } from '../../shared/domain/models/user.model';

export interface HomeData {
  user: User;
  account: Account;
}
