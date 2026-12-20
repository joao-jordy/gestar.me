import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import ProfissaoResolve from './route/profissao-routing-resolve.service';

const profissaoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/profissao').then(m => m.Profissao),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/profissao-detail').then(m => m.ProfissaoDetail),
    resolve: {
      profissao: ProfissaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/profissao-update').then(m => m.ProfissaoUpdate),
    resolve: {
      profissao: ProfissaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/profissao-update').then(m => m.ProfissaoUpdate),
    resolve: {
      profissao: ProfissaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default profissaoRoute;
