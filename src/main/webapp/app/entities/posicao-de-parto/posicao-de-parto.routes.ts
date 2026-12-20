import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import PosicaoDePartoResolve from './route/posicao-de-parto-routing-resolve.service';

const posicaoDePartoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/posicao-de-parto').then(m => m.PosicaoDeParto),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/posicao-de-parto-detail').then(m => m.PosicaoDePartoDetail),
    resolve: {
      posicaoDeParto: PosicaoDePartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/posicao-de-parto-update').then(m => m.PosicaoDePartoUpdate),
    resolve: {
      posicaoDeParto: PosicaoDePartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/posicao-de-parto-update').then(m => m.PosicaoDePartoUpdate),
    resolve: {
      posicaoDeParto: PosicaoDePartoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default posicaoDePartoRoute;
