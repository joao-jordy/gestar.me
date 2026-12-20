import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import PlanoDeSaudeResolve from './route/plano-de-saude-routing-resolve.service';

const planoDeSaudeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/plano-de-saude').then(m => m.PlanoDeSaude),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/plano-de-saude-detail').then(m => m.PlanoDeSaudeDetail),
    resolve: {
      planoDeSaude: PlanoDeSaudeResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/plano-de-saude-update').then(m => m.PlanoDeSaudeUpdate),
    resolve: {
      planoDeSaude: PlanoDeSaudeResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/plano-de-saude-update').then(m => m.PlanoDeSaudeUpdate),
    resolve: {
      planoDeSaude: PlanoDeSaudeResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default planoDeSaudeRoute;
