import { Profile } from '../entities/profile.entity';

export abstract class ProfileRepository {
  abstract getProfile(): Profile;
  abstract signOut(): void;
}
