import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const organisateurGuard: CanActivateFn = () => {
  if (inject(Session).role() === 'organisateur') return true;
  return inject(Router).createUrlTree(['/evenements']);
};