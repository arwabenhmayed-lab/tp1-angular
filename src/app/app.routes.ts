
import { Routes } from '@angular/router';
import { ListeCoursComponent } from '../composants/liste-cours/liste-cours';
import { DetailCoursComponent } from '../composants/detail-cours/detail-cours';
import { authGuard } from './guards/auth-guard';
import { Inscription } from './pages/inscription/inscription';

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
 path: 'cours/:id/inscription',
 component: Inscription,
 canActivate: [authGuard],
 title: 'Inscription',
 },
  {
    path: '**',
    redirectTo: 'cours'
  }
];
