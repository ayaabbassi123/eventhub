import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private session = inject(Session);
  private _liste = signal<Reservation[]>([]);
  readonly miennes = computed(() =>
    this._liste().filter(r => r.email === this.session.utilisateur()?.email));
}