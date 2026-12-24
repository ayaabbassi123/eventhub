import { AbstractControl, ValidationErrors } from '@angular/forms';

export function dateFuture(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  return new Date(control.value).getTime() > Date.now() ? null : { dateFuture: true };
}