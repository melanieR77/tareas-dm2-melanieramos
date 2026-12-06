import { Injectable, inject } from '@angular/core';
import { Profile } from '../entities/profile.entity';
import { ProfileRepository } from '../repositories/profile.repository';

@Injectable()
export class GetProfileUseCase {
  private repository = inject(ProfileRepository);

  execute(): Profile {
    return this.repository.getProfile();
  }
}
