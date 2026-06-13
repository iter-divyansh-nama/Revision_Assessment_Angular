import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { selectIsAdmin, selectIsAuthenticated } from '../../store/auth/auth.selectors';

/**
 * Restricts access to routes that should only be visible to users with
 * the "admin" role.
 *  - Not authenticated  -> redirect to /login
 *  - Authenticated, not admin -> redirect to /unauthorized
 *  - Authenticated admin -> allow
 */
export const adminGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return combineLatest([
    store.select(selectIsAuthenticated),
    store.select(selectIsAdmin),
  ]).pipe(
    take(1),
    map(([isAuthenticated, isAdmin]) => {
      if (!isAuthenticated) {
        return router.createUrlTree(['/login']);
      }
      if (!isAdmin) {
        return router.createUrlTree(['/unauthorized']);
      }
      return true;
    }),
  );
};
