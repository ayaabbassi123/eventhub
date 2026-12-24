import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { EvenementsService } from './evenements';
import { SessionService } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly evenements = inject(EvenementsService);
  private readonly session = inject(SessionService);
  private readonly _liste = signal<Reservation[]>([]);

  readonly miennes = computed(() => {
    const email = this.session.utilisateur()?.email;
    if (!email) {
      return [];
    }
    return this._liste().filter((r) => r.email === email);
  });

  dejaReserve(evenementId: number) {
    return this.miennes().some((r) => r.evenementId === evenementId);
  }

  reserver(evenementId: number, nbPlaces: number, telephone: string) {
    const email = this.session.utilisateur()?.email;
    if (!email || this.dejaReserve(evenementId)) {
      return;
    }

    this._liste.update((l) => [
      ...l,
      {
        id: Date.now(),
        evenementId,
        email,
        nbPlaces,
        telephone,
        dateReservation: new Date(),
      },
    ]);

    this.evenements.ajusterPlaces(evenementId, nbPlaces);
  }

  annuler(r: Reservation) {
    this._liste.update((l) => l.filter((x) => x.id !== r.id));
    this.evenements.ajusterPlaces(r.evenementId, -r.nbPlaces);
  }
}