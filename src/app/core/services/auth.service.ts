import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthResponse, Credentials, User } from '../models/user.model';

// Platzi Fake Store API - JWT auth endpoints
// Docs: https://fakeapi.platzi.com/en/rest/auth-jwt/
const BASE_URL = 'https://api.escuelajs.co/api/v1';

export const TOKEN_KEY = 'auth_token';
export const REFRESH_TOKEN_KEY = 'auth_refresh_token';
export const USER_KEY = 'auth_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  /**
   * POST /auth/login -> { access_token, refresh_token }
   */
  login(credentials: Credentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${BASE_URL}/auth/login`, credentials);
  }

  /**
   * GET /auth/profile -> logged in user's profile (id, email, name, role, avatar)
   * Requires Authorization: Bearer <token> header.
   */
  getProfile(token: string): Observable<User> {
    return this.http.get<User>(`${BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  saveSession(token: string, refreshToken: string, user: User): void {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  getStoredToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  getStoredUser(): User | null {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  }
}
