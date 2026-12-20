import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import GrauDeParentescoResolve from './route/grau-de-parentesco-routing-resolve.service';

const grauDeParentescoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/grau-de-parentesco').then(m => m.GrauDeParentesco),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/grau-de-parentesco-detail').then(m => m.GrauDeParentescoDetail),
    resolve: {
      grauDeParentesco: GrauDeParentescoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/grau-de-parentesco-update').then(m => m.GrauDeParentescoUpdate),
    resolve: {
      grauDeParentesco: GrauDeParentescoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/grau-de-parentesco-update').then(m => m.GrauDeParentescoUpdate),
    resolve: {
      grauDeParentesco: GrauDeParentescoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default grauDeParentescoRoute;
