import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../domain/entities/user.interface';
import { AuthRepository } from '../../domain/repositories/auth.repository';

@Injectable({ providedIn: 'root' })
export class RegisterUserUseCase {
  private readonly authRepository = inject(AuthRepository);

  execute(user: User): Observable<void> {
    return this.authRepository.registerUser(user);
  }
}
