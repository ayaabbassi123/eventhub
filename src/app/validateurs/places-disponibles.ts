import { ValidatorFn } from '@angular/forms';

export function placesDisponibles(restantes: number): ValidatorFn {
  return control => control.value <= restantes ? null : { placesDisponibles: true };
}