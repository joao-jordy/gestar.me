import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import EspecialidadeMedicaResolve from './route/especialidade-medica-routing-resolve.service';

const especialidadeMedicaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/especialidade-medica').then(m => m.EspecialidadeMedica),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/especialidade-medica-detail').then(m => m.EspecialidadeMedicaDetail),
    resolve: {
      especialidadeMedica: EspecialidadeMedicaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/especialidade-medica-update').then(m => m.EspecialidadeMedicaUpdate),
    resolve: {
      especialidadeMedica: EspecialidadeMedicaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/especialidade-medica-update').then(m => m.EspecialidadeMedicaUpdate),
    resolve: {
      especialidadeMedica: EspecialidadeMedicaResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default especialidadeMedicaRoute;
