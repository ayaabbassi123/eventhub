import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation implements OnInit {
  id = input.required<string>();
  service = inject(Evenements);
  reservations = inject(Reservations);
  session = inject(Session);
  confirme = signal(false);

  form = new FormGroup({
    nom: new FormControl('', [Validators.required, nomComplet]),
    telephone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]),
    places: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(4)]),
    reglement: new FormControl(false, [Validators.requiredTrue]),
  });

  get nom() { return this.form.controls.nom; }
  get telephone() { return this.form.controls.telephone; }
  get places() { return this.form.controls.places; }
  get reglement() { return this.form.controls.reglement; }

  evenement() { return this.service.trouver(Number(this.id())); }

  ngOnInit() {
    this.form.patchValue({ nom: this.session.utilisateur()?.nom ?? '' });
    const e = this.evenement();
    if (e) this.places.addValidators(placesDisponibles(e.capacite - e.placesReservees));
  }

  ouvert() {
    const e = this.evenement();
    return !!e && e.placesReservees < e.capacite && e.date.getTime() > Date.now()
      && !this.reservations.dejaReserve(e.id);
  }

  envoyer() {
    const e = this.evenement();
    if (this.form.invalid || !e) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.reservations.reserver(e.id, v.places ?? 1, v.telephone ?? '');
    this.confirme.set(true);
  }
}