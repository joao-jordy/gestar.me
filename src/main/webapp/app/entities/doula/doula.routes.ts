import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import DoulaResolve from './route/doula-routing-resolve.service';

const doulaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/doula').then(m => m.Doula),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/doula-detail').then(m => m.DoulaDetail),
    resolve: {
      doula: DoulaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/doula-update').then(m => m.DoulaUpdate),
    resolve: {
      doula: DoulaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/doula-update').then(m => m.DoulaUpdate),
    resolve: {
      doula: DoulaResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default doulaRoute;
