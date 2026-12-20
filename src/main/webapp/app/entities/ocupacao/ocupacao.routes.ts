import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import OcupacaoResolve from './route/ocupacao-routing-resolve.service';

const ocupacaoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/ocupacao').then(m => m.Ocupacao),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/ocupacao-detail').then(m => m.OcupacaoDetail),
    resolve: {
      ocupacao: OcupacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/ocupacao-update').then(m => m.OcupacaoUpdate),
    resolve: {
      ocupacao: OcupacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/ocupacao-update').then(m => m.OcupacaoUpdate),
    resolve: {
      ocupacao: OcupacaoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default ocupacaoRoute;
