import { Component, inject, signal } from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenements } from '../../services/evenements';

@Component({ selector: 'app-liste', imports: [CarteEvenement], templateUrl: './liste.html', styleUrl: './liste.css' })
export class Liste {
  service = inject(Evenements);
  favoris = signal<number[]>([]);

  ajouterFavori(id: number) {
    this.favoris.update(f => f.includes(id) ? f : [...f, id]);
  }
}