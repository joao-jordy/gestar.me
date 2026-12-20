import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import AntecedenteDeSaudeResolve from './route/antecedente-de-saude-routing-resolve.service';

const antecedenteDeSaudeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/antecedente-de-saude').then(m => m.AntecedenteDeSaude),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/antecedente-de-saude-detail').then(m => m.AntecedenteDeSaudeDetail),
    resolve: {
      antecedenteDeSaude: AntecedenteDeSaudeResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/antecedente-de-saude-update').then(m => m.AntecedenteDeSaudeUpdate),
    resolve: {
      antecedenteDeSaude: AntecedenteDeSaudeResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/antecedente-de-saude-update').then(m => m.AntecedenteDeSaudeUpdate),
    resolve: {
      antecedenteDeSaude: AntecedenteDeSaudeResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default antecedenteDeSaudeRoute;
