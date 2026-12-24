import { Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class EvenementsService {
  private _evenements = signal<Evenement[]>(EVENEMENTS);
  readonly evenements = this._evenements.asReadonly();

  getById(id: number): Evenement | undefined {
    return this._evenements().find((ev) => ev.id === id);
  }

  ajouter(ev: Evenement): void {
    const nouvelEvenement: Evenement = {
      id: this._evenements().length + 1,
      titre: ev.titre,
      description: ev.description,
      categorie: ev.categorie,
      club: ev.club,
      date: ev.date,
      lieu: ev.lieu,
      capacite: ev.capacite,
      placesReservees: 0,
      gratuit: ev.gratuit,
    };

    this._evenements.update((liste) => [...liste, nouvelEvenement]);
  }

  ajusterPlaces(id: number, delta: number): void {
    this._evenements.update((liste) => {
      return liste.map((ev) => {
        if (ev.id === id) {
          return {
            id: ev.id,
            titre: ev.titre,
            description: ev.description,
            categorie: ev.categorie,
            club: ev.club,
            date: ev.date,
            lieu: ev.lieu,
            capacite: ev.capacite,
            placesReservees: ev.placesReservees + delta,
            gratuit: ev.gratuit,
          };
        }
        return ev;
      });
    });
  }
}