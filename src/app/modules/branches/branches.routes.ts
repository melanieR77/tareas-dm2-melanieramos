import { Routes } from '@angular/router';
import { BranchRepository } from './domain/repositories/branch.repository';
import { BranchMockRepository } from './data/repositories/branch-mock.repository';
import { GetBranchesUseCase } from './domain/usecases/get-branches.usecase';

export const BRANCHES_ROUTES: Routes = [
  {
    path: '',
    providers: [{ provide: BranchRepository, useClass: BranchMockRepository }, GetBranchesUseCase],
    loadComponent: () =>
      import('./presentation/pages/branches-page/branches-page').then((m) => m.BranchesPage),
  },
];
