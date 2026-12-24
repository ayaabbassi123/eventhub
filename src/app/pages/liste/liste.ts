import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenements } from '../../services/evenements';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { TriEvenements } from '../../pipes/tri-evenements';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenements, TriEvenements],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  service = inject(Evenements);
  favoris = signal<number[]>([]);
  recherche = '';
  categorie = 'toutes';
  tri = 'asc';

  ajouterFavori(id: number) {
    this.favoris.update(f => f.includes(id) ? f : [...f, id]);
  }
}