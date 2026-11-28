
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnTete } from '../composants/en-tete/en-tete';
import { PiedPage } from '../composants/pied-page/pied-page';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Session } from './services/session';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    EnTete,
    PiedPage
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  session = inject(Session);

private router = inject(Router);

deconnecter() {

  this.session.deconnecter();

  this.router.navigateByUrl('/');

}
}
