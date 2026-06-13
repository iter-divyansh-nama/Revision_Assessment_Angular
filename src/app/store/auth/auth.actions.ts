import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Credentials, User } from '../../core/models/user.model';

export const AuthActions = createActionGroup({
  source: 'Auth',
  events: {
    // Triggered when the login form is submitted
    'Login': props<{ credentials: Credentials }>(),
    'Login Success': props<{ user: User; token: string; refreshToken: string }>(),
    'Login Failure': props<{ error: string }>(),

    // Triggered on app start to restore session from local storage
    'Auto Login': emptyProps(),
    'Auto Login Success': props<{ user: User; token: string; refreshToken: string }>(),
    'Auto Login Failure': emptyProps(),

    // Triggered when the user clicks "Logout"
    'Logout': emptyProps(),
  },
});
