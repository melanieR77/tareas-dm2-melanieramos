import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { User } from '../../domain/entities/user.interface';
import { AuthRepository } from '../../domain/repositories/auth.repository';

@Injectable()
export class AuthMockRepository extends AuthRepository {
  registerUser(user: User): Observable<void> {
    console.log('Usuario registrado:', user);
    return of(void 0).pipe(delay(500));
  }

  verifyEmailCode(verificationCode: string): Observable<boolean> {
    return of(verificationCode.length === 6).pipe(delay(500));
  }
}
