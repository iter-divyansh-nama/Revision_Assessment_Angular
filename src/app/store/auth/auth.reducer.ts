import { createReducer, on } from '@ngrx/store';
import { AuthActions } from './auth.actions';
import { AuthState, initialAuthState } from './auth.state';

export const authReducer = createReducer(
  initialAuthState,

  on(AuthActions.login, (state): AuthState => ({
    ...state,
    isLoading: true,
    error: null,
  })),

  on(AuthActions.loginSuccess, (state, { user, token, refreshToken }): AuthState => ({
    ...state,
    user,
    token,
    refreshToken,
    isLoading: false,
    error: null,
  })),

  on(AuthActions.loginFailure, (state, { error }): AuthState => ({
    ...state,
    isLoading: false,
    error,
    user: null,
    token: null,
    refreshToken: null,
  })),

  on(AuthActions.autoLoginSuccess, (state, { user, token, refreshToken }): AuthState => ({
    ...state,
    user,
    token,
    refreshToken,
    error: null,
  })),

  on(AuthActions.autoLoginFailure, (): AuthState => ({
    ...initialAuthState,
  })),

  on(AuthActions.logout, (): AuthState => ({
    ...initialAuthState,
  })),
);
