import { Injectable, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({ providedIn: 'root' })
export class Session {
  private comptes = [
    { email: 'etudiant@iset.tn', motDePasse: 'etudiant123', nom: 'Étudiant Démo', role: 'etudiant' as const },
    { email: 'club@iset.tn', motDePasse: 'club123', nom: 'Club Informatique', role: 'organisateur' as const },
  ];

  private _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();

  connecter(email: string, motDePasse: string): boolean {
    const c = this.comptes.find(c => c.email === email && c.motDePasse === motDePasse);
    if (!c) return false;
    this._utilisateur.set({ email: c.email, nom: c.nom, role: c.role });
    return true;
  }

  deconnecter() { this._utilisateur.set(null); }
  connecte() { return this._utilisateur() !== null; }
  role() { return this._utilisateur()?.role; }
}