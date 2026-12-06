import { Injectable, inject } from '@angular/core';
import { ProfileRepository } from '../repositories/profile.repository';

@Injectable()
export class SignOutUseCase {
  private repository = inject(ProfileRepository);

  execute(): void {
    this.repository.signOut();
  }
}
