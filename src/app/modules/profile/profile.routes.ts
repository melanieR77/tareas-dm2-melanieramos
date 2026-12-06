import { Routes } from '@angular/router';
import { ProfileRepository } from './domain/repositories/profile.repository';
import { ProfileSessionRepository } from './data/repositories/profile-session.repository';
import { GetProfileUseCase } from './domain/usecases/get-profile.usecase';
import { SignOutUseCase } from './domain/usecases/sign-out.usecase';

export const PROFILE_ROUTES: Routes = [
  {
    path: '',
    providers: [
      { provide: ProfileRepository, useClass: ProfileSessionRepository },
      GetProfileUseCase,
      SignOutUseCase,
    ],
    loadComponent: () =>
      import('./presentation/pages/profile-page/profile-page').then((m) => m.ProfilePage),
  },
];
