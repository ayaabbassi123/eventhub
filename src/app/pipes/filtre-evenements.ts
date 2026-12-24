import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenements implements PipeTransform {
  transform(liste: readonly Evenement[], texte: string, categorie: string): Evenement[] {
    const t = texte.toLowerCase();
    return liste.filter(e =>
      (categorie === 'toutes' || e.categorie === categorie) &&
      (e.titre.toLowerCase().includes(t) || e.club.toLowerCase().includes(t)));
  }
}