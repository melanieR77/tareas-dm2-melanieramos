import { Injectable, inject } from '@angular/core';
import { Profile } from '../../domain/entities/profile.entity';
import { ProfileRepository } from '../../domain/repositories/profile.repository';
import { AuthService } from '../../../../shared/services/auth.service';

@Injectable()
export class ProfileSessionRepository extends ProfileRepository {
  private authService = inject(AuthService);

  getProfile(): Profile {
    const user = this.authService.getUser();
    return { name: user?.name ?? '', email: user?.email ?? '' };
  }

  signOut(): void {
    this.authService.logout();
  }
}
