import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import IndicacaoDeCesareaResolve from './route/indicacao-de-cesarea-routing-resolve.service';

const indicacaoDeCesareaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/indicacao-de-cesarea').then(m => m.IndicacaoDeCesarea),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/indicacao-de-cesarea-detail').then(m => m.IndicacaoDeCesareaDetail),
    resolve: {
      indicacaoDeCesarea: IndicacaoDeCesareaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/indicacao-de-cesarea-update').then(m => m.IndicacaoDeCesareaUpdate),
    resolve: {
      indicacaoDeCesarea: IndicacaoDeCesareaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/indicacao-de-cesarea-update').then(m => m.IndicacaoDeCesareaUpdate),
    resolve: {
      indicacaoDeCesarea: IndicacaoDeCesareaResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default indicacaoDeCesareaRoute;
