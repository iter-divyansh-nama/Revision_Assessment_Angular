import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AUTH_FEATURE_KEY, AuthState } from './auth.state';

export const selectAuthState = createFeatureSelector<AuthState>(AUTH_FEATURE_KEY);

export const selectUser = createSelector(
  selectAuthState,
  (state) => state.user,
);

export const selectToken = createSelector(
  selectAuthState,
  (state) => state.token,
);

export const selectIsAuthenticated = createSelector(
  selectToken,
  (token) => !!token,
);

export const selectUserRole = createSelector(
  selectUser,
  (user) => user?.role ?? null,
);

export const selectIsAdmin = createSelector(
  selectUserRole,
  (role) => role === 'admin',
);

export const selectIsLoading = createSelector(
  selectAuthState,
  (state) => state.isLoading,
);

export const selectAuthError = createSelector(
  selectAuthState,
  (state) => state.error,
);
