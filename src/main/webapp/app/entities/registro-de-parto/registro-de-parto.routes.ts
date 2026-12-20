import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import RegistroDePartoResolve from './route/registro-de-parto-routing-resolve.service';

const registroDePartoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/registro-de-parto').then(m => m.RegistroDeParto),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/registro-de-parto-detail').then(m => m.RegistroDePartoDetail),
    resolve: {
      registroDeParto: RegistroDePartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/registro-de-parto-update').then(m => m.RegistroDePartoUpdate),
    resolve: {
      registroDeParto: RegistroDePartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/registro-de-parto-update').then(m => m.RegistroDePartoUpdate),
    resolve: {
      registroDeParto: RegistroDePartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default registroDePartoRoute;
