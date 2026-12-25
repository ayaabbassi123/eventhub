import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css',
})
export class NouvelEvenement {
  service = inject(Evenements);
  router = inject(Router);

  form = new FormGroup({
    titre: new FormControl('', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]),
    description: new FormControl('', [Validators.required, Validators.minLength(20)]),
    categorie: new FormControl<Categorie>('atelier', [Validators.required]),
    club: new FormControl('', [Validators.required]),
    lieu: new FormControl('', [Validators.required]),
    date: new FormControl('', [Validators.required, dateFuture]),
capacite: new FormControl<number | null>(null, [Validators.required, Validators.min(5), Validators.pattern(/^[0-9]+$/)]),    gratuit: new FormControl(true),
  });

  publier() {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const id = this.service.ajouter({
      titre: v.titre!, description: v.description!, categorie: v.categorie!,
      club: v.club!, lieu: v.lieu!, date: new Date(v.date!),
      capacite: v.capacite!, gratuit: v.gratuit!,
    });
    this.router.navigate(['/evenements', id]);
  }
}