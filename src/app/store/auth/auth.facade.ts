import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AuthActions } from './auth.actions';
import {
  selectAuthError,
  selectIsAdmin,
  selectIsAuthenticated,
  selectIsLoading,
  selectUser,
  selectUserRole,
} from './auth.selectors';
import { Credentials } from '../../core/models/user.model';

/**
 * Facade that exposes a simplified API for components to interact with the
 * auth feature state, hiding the underlying NgRx implementation details
 * (actions, selectors) behind a single injectable service.
 */
@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private store = inject(Store);

  user$ = this.store.select(selectUser);
  userRole$ = this.store.select(selectUserRole);
  isAuthenticated$ = this.store.select(selectIsAuthenticated);
  isAdmin$ = this.store.select(selectIsAdmin);
  isLoading$ = this.store.select(selectIsLoading);
  error$ = this.store.select(selectAuthError);

  login(credentials: Credentials): void {
    this.store.dispatch(AuthActions.login({ credentials }));
  }

  autoLogin(): void {
    this.store.dispatch(AuthActions.autoLogin());
  }

  logout(): void {
    this.store.dispatch(AuthActions.logout());
  }
}
