import { Injectable, signal, computed } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

const COMPTES = [
  { email: 'etudiant@iset.tn', mdp: 'etudiant123', nom: 'Étudiant Démo', role: 'etudiant' as const },
  { email: 'club@iset.tn', mdp: 'club123', nom: 'Club EventHub', role: 'organisateur' as const },
];

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly _utilisateur = signal<Utilisateur | null>(null);

  readonly utilisateur = this._utilisateur.asReadonly();
  readonly estConnecte = computed(() => this._utilisateur() !== null);
  readonly estOrganisateur = computed(() => this._utilisateur()?.role === 'organisateur');

  connecter(email: string, mdp: string): boolean {
    const emailPropre = email.trim().toLowerCase();
    const compte = COMPTES.find(
      (c) => c.email.toLowerCase() === emailPropre && c.mdp === mdp,
    );
    if (!compte) return false;

    this._utilisateur.set({
      email: compte.email,
      nom: compte.nom,
      role: compte.role,
    });
    return true;
  }

  deconnecter() {
    this._utilisateur.set(null);
  }
}