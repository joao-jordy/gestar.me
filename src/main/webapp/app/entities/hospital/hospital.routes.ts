import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import HospitalResolve from './route/hospital-routing-resolve.service';

const hospitalRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/hospital').then(m => m.Hospital),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/hospital-detail').then(m => m.HospitalDetail),
    resolve: {
      hospital: HospitalResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/hospital-update').then(m => m.HospitalUpdate),
    resolve: {
      hospital: HospitalResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/hospital-update').then(m => m.HospitalUpdate),
    resolve: {
      hospital: HospitalResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default hospitalRoute;
