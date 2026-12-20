import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import MedicoResolve from './route/medico-routing-resolve.service';

const medicoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/medico').then(m => m.Medico),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/medico-detail').then(m => m.MedicoDetail),
    resolve: {
      medico: MedicoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/medico-update').then(m => m.MedicoUpdate),
    resolve: {
      medico: MedicoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/medico-update').then(m => m.MedicoUpdate),
    resolve: {
      medico: MedicoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default medicoRoute;
