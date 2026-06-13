import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { AuthActions } from './auth.actions';
import { AuthService } from '../../core/services/auth.service';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);

  /**
   * 1. Call POST /auth/login to get access_token + refresh_token.
   * 2. Use the access_token to call GET /auth/profile to retrieve the user
   *    (including their role).
   * 3. Dispatch loginSuccess with the user + tokens, or loginFailure on error.
   */
  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      switchMap(({ credentials }) =>
        this.authService.login(credentials).pipe(
          switchMap(({ access_token, refresh_token }) =>
            this.authService.getProfile(access_token).pipe(
              map((user) =>
                AuthActions.loginSuccess({
                  user,
                  token: access_token,
                  refreshToken: refresh_token,
                }),
              ),
            ),
          ),
          catchError(() =>
            of(AuthActions.loginFailure({ error: 'Invalid email or password. Please try again.' })),
          ),
        ),
      ),
    ),
  );

  /**
   * Side effect on successful login: persist session to local storage and
   * navigate to the role-appropriate dashboard.
   */
  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(({ user, token, refreshToken }) => {
          this.authService.saveSession(token, refreshToken, user);
          const target = user.role === 'admin' ? '/admin' : '/user';
          this.router.navigate([target]);
        }),
      ),
    { dispatch: false },
  );

  /**
   * On app startup, attempt to restore the auth state from local storage.
   */
  autoLogin$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.autoLogin),
      map(() => {
        const token = this.authService.getStoredToken();
        const user = this.authService.getStoredUser();
        const refreshToken = localStorage.getItem('auth_refresh_token');

        if (token && user) {
          return AuthActions.autoLoginSuccess({ user, token, refreshToken: refreshToken ?? '' });
        }
        return AuthActions.autoLoginFailure();
      }),
    ),
  );

  /**
   * On logout: clear local storage and redirect to the login page.
   */
  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logout),
        tap(() => {
          this.authService.clearSession();
          this.router.navigate(['/login']);
        }),
      ),
    { dispatch: false },
  );
}
