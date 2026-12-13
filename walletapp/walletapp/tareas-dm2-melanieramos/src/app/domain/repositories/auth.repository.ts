import { Observable } from 'rxjs';
import { User } from '../entities/user.interface';

export abstract class AuthRepository {
  abstract registerUser(user: User): Observable<void>;
  abstract verifyEmailCode(verificationCode: string): Observable<boolean>;
}
