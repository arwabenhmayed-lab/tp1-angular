
import { Routes } from '@angular/router';
import { ListeCoursComponent } from '../composants/liste-cours/liste-cours';
import { DetailCoursComponent } from '../composants/detail-cours/detail-cours';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'cours',
    pathMatch: 'full'
  },
  {
    path: 'cours',
    component: ListeCoursComponent
  },
  {
    path: 'detail',
    component: DetailCoursComponent
  },
  {
  path: 'mes-inscriptions',

  loadComponent: () =>
    import('./pages/mes-inscriptions/mes-inscriptions')
      .then(m => m.MesInscriptions),

  canActivate: [authGuard],

  title: 'Mes inscriptions'
},
  {
    path: '**',
    redirectTo: 'cours'
  }
];
