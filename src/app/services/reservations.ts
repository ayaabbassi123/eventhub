import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Session } from './session';
import { Evenements } from './evenements';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private session = inject(Session);
  private evenements = inject(Evenements);
  private _liste = signal<Reservation[]>([]);

  readonly miennes = computed(() =>
    this._liste().filter(r => r.email === this.session.utilisateur()?.email));

  dejaReserve(evenementId: number) {
    return this.miennes().some(r => r.evenementId === evenementId);
  }

  reserver(evenementId: number, nbPlaces: number, telephone: string) {
    const email = this.session.utilisateur()?.email;
    if (!email || this.dejaReserve(evenementId)) return;
    this._liste.update(l => [...l,
      { id: Date.now(), evenementId, email, nbPlaces, telephone, dateReservation: new Date() }]);
    this.evenements.modifierPlaces(evenementId, nbPlaces);
  }
    annuler(r: Reservation) {
    this._liste.update(l => l.filter(x => x.id !== r.id));
    this.evenements.modifierPlaces(r.evenementId, -r.nbPlaces);
  }
}