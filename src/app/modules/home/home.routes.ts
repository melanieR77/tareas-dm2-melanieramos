import { Routes } from '@angular/router';
import { HomeRepository } from './domain/repositories/home.repository';
import { HomeMockRepository } from './data/repositories/home-mock.repository';
import { GetAccountUseCase } from './domain/usecases/get-account.usecase';
import { GetTransactionsUseCase } from './domain/usecases/get-transactions.usecase';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    providers: [
      { provide: HomeRepository, useClass: HomeMockRepository },
      GetAccountUseCase,
      GetTransactionsUseCase,
    ],
    loadComponent: () =>
      import('./presentation/pages/home-page/home-page').then((m) => m.HomePage),
  },
];
