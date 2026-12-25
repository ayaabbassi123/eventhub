# EventHub

Application Angular 22 (composants standalone) pour consulter et réserver les événements des clubs étudiants. Les clubs organisateurs peuvent aussi publier de nouveaux événements.

## Lancement

Prérequis : Node.js LTS et Angular CLI 22.

```bash
npm install
ng serve --open    # http://localhost:4200
ng build           # compilation de production
```

## Comptes de démonstration

| E-mail | Mot de passe | Rôle |
|---|---|---|
| etudiant@iset.tn | etudiant123 | etudiant |
| club@iset.tn | club123 | organisateur |

L'authentification est simulée côté client : elle ne constitue pas une sécurité réelle. Les données sont en mémoire et un rechargement de la page (F5) les réinitialise.

## Exigences réalisées

| ID | Exigence | État |
|---|---|---|
| EF-01 | En-tête, router-outlet, pied de page en @defer | Réalisée |
| EF-02 | Liste, carte-evenement, badges, favoris | Réalisée |
| EF-03 | Recherche, filtre, tri, 3 pipes personnalisés | Réalisée |
| EF-04 | Détail d'un événement | Réalisée |
| EF-05 | Connexion et guards | Réalisée |
| EF-06 | Réservation de places | Réalisée |
| EF-07 | Mes réservations et annulation | Réalisée |
| EF-08 | Création d'un événement | Réalisée |
| EF-09 | Page 404 | Réalisée |

## Bonus (EF-10)

- Bloc « Événements recommandés » sur la page détail, chargé avec `@defer`, `@placeholder` et `@loading`.

