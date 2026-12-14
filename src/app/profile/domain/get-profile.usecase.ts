import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserService } from '../../shared/infrastructure/user.service';
import { User } from '../../shared/domain/models/user.model';

@Injectable({ providedIn: 'root' })
export class GetProfileUseCase {
  constructor(private users: UserService) {}

  execute(): Observable<User> {
    return this.users.getMe();
  }
}
