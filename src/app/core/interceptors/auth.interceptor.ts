import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { take } from 'rxjs/operators';
import { selectToken } from '../../store/auth/auth.selectors';

/**
 * Automatically attaches the JWT access token (if present in the NgRx
 * store) to every outgoing HTTP request via the Authorization header.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(Store);

  let token: string | null = null;
  store.select(selectToken).pipe(take(1)).subscribe((value) => (token = value));

  if (token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    return next(authReq);
  }

  return next(req);
};
