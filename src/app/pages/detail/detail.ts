import { Component, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlaces],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  id = input.required<string>();
  service = inject(Evenements);
  reservations = inject(Reservations);
  maintenant = Date.now();

  evenement() { return this.service.trouver(Number(this.id())); }
    recommandes(id: number, categorie: string) {
    return this.service.liste()
      .filter(x => x.categorie === categorie && x.id !== id && x.date.getTime() > this.maintenant)
      .slice(0, 3);
  }
}