import { Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private _liste = signal<Evenement[]>(EVENEMENTS);
  readonly liste = this._liste.asReadonly();

  trouver(id: number) { return this._liste().find(e => e.id === id); }
    modifierPlaces(id: number, nb: number) {
    this._liste.update(l => l.map(e =>
      e.id === id ? { ...e, placesReservees: e.placesReservees + nb } : e));
  }
    ajouter(data: Omit<Evenement, 'id' | 'placesReservees'>): number {
    const id = Math.max(0, ...this._liste().map(e => e.id)) + 1;
    this._liste.update(l => [...l, { ...data, id, placesReservees: 0 }]);
    return id;
  }
}