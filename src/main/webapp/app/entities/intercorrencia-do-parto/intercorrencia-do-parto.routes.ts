import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import IntercorrenciaDoPartoResolve from './route/intercorrencia-do-parto-routing-resolve.service';

const intercorrenciaDoPartoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/intercorrencia-do-parto').then(m => m.IntercorrenciaDoParto),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/intercorrencia-do-parto-detail').then(m => m.IntercorrenciaDoPartoDetail),
    resolve: {
      intercorrenciaDoParto: IntercorrenciaDoPartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/intercorrencia-do-parto-update').then(m => m.IntercorrenciaDoPartoUpdate),
    resolve: {
      intercorrenciaDoParto: IntercorrenciaDoPartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/intercorrencia-do-parto-update').then(m => m.IntercorrenciaDoPartoUpdate),
    resolve: {
      intercorrenciaDoParto: IntercorrenciaDoPartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default intercorrenciaDoPartoRoute;
