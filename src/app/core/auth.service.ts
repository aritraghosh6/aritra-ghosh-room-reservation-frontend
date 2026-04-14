import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { API_BASE_URL } from './api.config';
import type { AuthPayload, UserRole } from '../models/types';

/** localStorage key when “Remember me” is used (username + password). Not for production high-security apps. */
/** Bumped to invalidate old saved passwords after account reset. */
const REMEMBER_STORAGE_KEY = 'roomreserve.rememberCredentials.v2';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  /** Populated after session hydration or successful login (JWT is HttpOnly — never stored in JS). */
  readonly payload = signal<AuthPayload | null>(null);

  readonly isLoggedIn = computed(() => this.payload() !== null);

  readonly role = computed<UserRole | null>(() => this.payload()?.role ?? null);

  readonly isAdmin = computed(() => this.payload()?.role === 'ADMIN');

  /**
   * Prime CSRF cookie, then restore user from RR_ACCESS cookie if present.
   * Runs from APP_INITIALIZER before the first route.
   */
  hydrateSession(): Observable<void> {
    try {
      localStorage.removeItem('roomreserve.rememberCredentials');
    } catch {
      /* ignore */
    }
    return this.http.get(`${API_BASE_URL}/auth/bootstrap`, { withCredentials: true, observe: 'response' }).pipe(
      switchMap(() =>
        this.http.get<AuthPayload>(`${API_BASE_URL}/auth/me`, { withCredentials: true }).pipe(
          tap((u) => this.payload.set(u)),
          catchError(() => {
            this.payload.set(null);
            return of(undefined);
          }),
        ),
      ),
      catchError(() => {
        this.payload.set(null);
        return of(undefined);
      }),
      map(() => undefined),
    );
  }

  login(username: string, password: string, rememberMe = false) {
    return this.http
      .post<AuthPayload>(
        `${API_BASE_URL}/auth/login`,
        { username, password, rememberMe },
        { withCredentials: true },
      )
      .pipe(tap((res) => this.payload.set(res)));
  }

  /** Call after login succeeds for the correct portal (admin vs customer). */
  saveRememberPreference(username: string, password: string, rememberMe: boolean): void {
    if (rememberMe) {
      this.persistRememberedCredentials(username, password);
    } else {
      this.clearRememberedCredentials();
    }
  }

  /** Store username/password for “remember me” (login or post–sign-up prompt). */
  persistRememberedCredentials(username: string, password: string): void {
    try {
      localStorage.setItem(REMEMBER_STORAGE_KEY, JSON.stringify({ username, password }));
    } catch {
      /* ignore */
    }
  }

  clearRememberedCredentials(): void {
    localStorage.removeItem(REMEMBER_STORAGE_KEY);
  }

  /** Reads saved credentials from “Remember me”, if any. */
  readRememberedCredentials(): { username: string; password: string } | null {
    try {
      const raw = localStorage.getItem(REMEMBER_STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const o = JSON.parse(raw) as { username?: string; password?: string };
      if (typeof o.username === 'string' && typeof o.password === 'string') {
        return { username: o.username, password: o.password };
      }
    } catch {
      /* ignore */
    }
    return null;
  }

  /** Clears HttpOnly session cookie and local user state (e.g. wrong role after login). */
  revokeSession(): Observable<void> {
    return this.http.post(`${API_BASE_URL}/auth/logout`, {}, { withCredentials: true }).pipe(
      tap(() => this.payload.set(null)),
      map(() => undefined),
    );
  }

  register(username: string, password: string, email?: string) {
    const body: { username: string; password: string; email?: string } = { username, password };
    if (email?.trim()) {
      body.email = email.trim();
    }
    return this.http
      .post<AuthPayload>(`${API_BASE_URL}/auth/register`, body, { withCredentials: true })
      .pipe(tap((res) => this.payload.set(res)));
  }

  logout() {
    this.http.post(`${API_BASE_URL}/auth/logout`, {}, { withCredentials: true }).subscribe({
      next: () => {
        this.payload.set(null);
        localStorage.removeItem(REMEMBER_STORAGE_KEY);
        void this.router.navigateByUrl('/welcome');
      },
      error: () => {
        this.payload.set(null);
        localStorage.removeItem(REMEMBER_STORAGE_KEY);
        void this.router.navigateByUrl('/welcome');
      },
    });
  }
}
