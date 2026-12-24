import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'triEvenements' })
export class TriEvenements implements PipeTransform {
  transform(liste: readonly Evenement[], tri: string): Evenement[] {
    const places = (e: Evenement) => e.capacite - e.placesReservees;
    return [...liste].sort((a, b) => {
      if (tri === 'places') return places(b) - places(a);
      if (tri === 'desc') return b.date.getTime() - a.date.getTime();
      return a.date.getTime() - b.date.getTime();
    });
  }
}