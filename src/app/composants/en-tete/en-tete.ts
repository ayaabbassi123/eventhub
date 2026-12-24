import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SessionService } from '../../services/session';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-en-tete',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.css',
})
export class EnTete {
  session = inject(SessionService);
  reservations = inject(Reservations);
}