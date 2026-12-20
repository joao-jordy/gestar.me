import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import TipoSanguineoResolve from './route/tipo-sanguineo-routing-resolve.service';

const tipoSanguineoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/tipo-sanguineo').then(m => m.TipoSanguineo),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/tipo-sanguineo-detail').then(m => m.TipoSanguineoDetail),
    resolve: {
      tipoSanguineo: TipoSanguineoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/tipo-sanguineo-update').then(m => m.TipoSanguineoUpdate),
    resolve: {
      tipoSanguineo: TipoSanguineoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/tipo-sanguineo-update').then(m => m.TipoSanguineoUpdate),
    resolve: {
      tipoSanguineo: TipoSanguineoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default tipoSanguineoRoute;
