# NgRx Auth & Authorization Demo (Angular 19)

A feature-based Angular 19 application demonstrating a complete authentication
and role-based authorization flow using **NgRx Store**, **NgRx Effects**,
**Reactive Forms**, **Route Guards**, and an **HTTP Interceptor**, backed by
the [Platzi Fake Store API](https://fakeapi.platzi.com/en/rest/auth-jwt/).

## Features

- **Login page** (`/login`) with Angular Reactive Forms + validation.
- **NgRx Store** holds `user`, `token`, `refreshToken`, `isLoading`, `error`.
- **NgRx Effects**:
  - `login$` — calls `POST /auth/login`, then `GET /auth/profile` to fetch the
    user (including `role`), then dispatches `loginSuccess` / `loginFailure`.
  - `loginSuccess$` — persists session to `localStorage` and navigates to
    `/admin` or `/user` based on role.
  - `autoLogin$` — restores session from `localStorage` on app startup.
  - `logout$` — clears `localStorage` and the store, redirects to `/login`.
- **Selectors**: `selectUser`, `selectToken`, `selectIsAuthenticated`,
  `selectIsAdmin`, `selectIsLoading`, `selectAuthError`.
- **AuthFacade** — single injectable surface for components to dispatch
  actions and read state (Facade pattern).
- **Route Guards**:
  - `authGuard` — blocks unauthenticated users, redirects to `/login`.
  - `adminGuard` — blocks non-admin users from `/admin`, redirects to
    `/unauthorized`.
- **HTTP Interceptor** (`authInterceptor`) — attaches
  `Authorization: Bearer <token>` to every outgoing request automatically.
- **Dashboards**: separate `/admin` and `/user` pages with role-aware UI.
- **Unauthorized page** (`/unauthorized`) for blocked role access.

## Project Structure

```
src/app/
├── core/
│   ├── models/user.model.ts
│   ├── services/auth.service.ts        # Platzi API calls + localStorage
│   ├── guards/auth.guard.ts            # authGuard
│   ├── guards/role.guard.ts            # adminGuard
│   └── interceptors/auth.interceptor.ts
├── store/auth/
│   ├── auth.state.ts
│   ├── auth.actions.ts
│   ├── auth.reducer.ts
│   ├── auth.selectors.ts
│   ├── auth.effects.ts
│   └── auth.facade.ts                  # Facade pattern
├── features/
│   ├── login/
│   ├── user-dashboard/
│   ├── admin-dashboard/
│   └── unauthorized/
├── app.routes.ts
├── app.config.ts
├── app.component.ts (dispatches autoLogin on init)
```

## API Endpoints Used (Platzi Fake Store API)

- `POST https://api.escuelajs.co/api/v1/auth/login`
  - Body: `{ "email": "...", "password": "..." }`
  - Returns: `{ "access_token": "...", "refresh_token": "..." }`
- `GET https://api.escuelajs.co/api/v1/auth/profile`
  - Header: `Authorization: Bearer <access_token>`
  - Returns the logged-in user, including `role` (`"admin"` or `"customer"`)

## Demo Credentials

Per the Platzi Fake Store API docs:

| Role     | Email             | Password   |
|----------|-------------------|------------|
| Customer | `john@mail.com`   | `changeme` |
| Admin    | `admin@mail.com`  | `admin123` |

The login page includes buttons to auto-fill either set of credentials.

> Note: Roles returned by the API are `"admin"` and `"customer"`. The app
> treats `"admin"` as the **Admin** role and any other role as the standard
> **User** role.

## Running the App

```bash
npm install
npm start
```

Then open `http://localhost:4200`.

## How Role-Based Authorization Works

1. On login, the effect fetches the user's profile (which includes `role`).
2. `loginSuccess` stores `user`, `token`, and `refreshToken` in the NgRx
   store and in `localStorage`, then routes to `/admin` (if `role === 'admin'`)
   or `/user` otherwise.
3. `adminGuard` checks `selectIsAuthenticated` and `selectIsAdmin` before
   allowing access to `/admin`. Non-admins are redirected to `/unauthorized`.
4. `authGuard` checks `selectIsAuthenticated` before allowing access to
   `/user` (or any other authenticated-only route).
5. On every HTTP request, `authInterceptor` reads the token from the store
   via `selectToken` and attaches it as a `Bearer` token.
6. On app bootstrap, `AppComponent` dispatches `autoLogin()`, which reads
   `localStorage` and restores the session into the store if present.
7. `logout()` clears both the store and `localStorage`, and redirects to
   `/login`.
