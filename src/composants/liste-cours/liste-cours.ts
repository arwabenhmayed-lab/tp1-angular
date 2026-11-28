import { Component,
         EventEmitter,
         Output 
      } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FiltreCoursPipe } from '../../app/pipes/filtre-cours-pipe';
import { TriCoursPipe } from '../../app/pipes/tri-cours-pipe';
import { UpperCasePipe } from '@angular/common';
import { Cours, COURS } from '../../app/donnees/cours';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [

    FormsModule,
    UpperCasePipe,
    FiltreCoursPipe,
    TriCoursPipe,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  selector: 'app-liste-cours',
  standalone: true,
  styleUrl: './liste-cours.css',
  templateUrl: './liste-cours.html',
})
export class ListeCoursComponent {
coursActif: any;
recherche: string | undefined;
tri: "asc"|"desc"|undefined;
selectionner(_t18: Cours) {
throw new Error('Method not implemented.');
}
  cours: Cours[] = COURS;

 
}