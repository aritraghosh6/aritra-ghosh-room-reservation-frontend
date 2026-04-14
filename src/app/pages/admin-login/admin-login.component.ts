import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-hero auth-hero--admin">
        <div class="auth-hero__overlay"></div>
        <div class="auth-hero__content">
          <a routerLink="/welcome" class="back-link">← Back</a>
          <span class="auth-badge">Administrator</span>
          <h2 class="auth-hero__title">Operations &amp; oversight</h2>
          <p class="auth-hero__text">
            Sign in with an admin account to manage rooms, approvals, inventory, and customer insights.
          </p>
        </div>
      </div>
      <div class="auth-panel">
        <div class="card auth-card">
          <h1 class="page-title">Admin sign in</h1>
          <p class="page-sub">Use your administrator username and password.</p>

          <form [formGroup]="form" (ngSubmit)="submit()">
            <div class="field">
              <label for="au">Username</label>
              <input id="au" type="text" formControlName="username" autocomplete="username" />
            </div>
            <div class="field">
              <label for="ap">Password</label>
              <div class="password-field-wrap">
                <input
                  id="ap"
                  [type]="showPassword ? 'text' : 'password'"
                  formControlName="password"
                  autocomplete="current-password"
                />
                <button
                  type="button"
                  class="password-toggle"
                  (click)="showPassword = !showPassword"
                  [attr.aria-label]="showPassword ? 'Hide password' : 'Show password'"
                  [attr.aria-pressed]="showPassword"
                >
                  @if (showPassword) {
                    <svg
                      class="toggle-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path
                        d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
                      />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  } @else {
                    <svg
                      class="toggle-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  }
                </button>
              </div>
            </div>
            <label class="remember-row">
              <input type="checkbox" formControlName="rememberMe" />
              <span>Remember username &amp; password on this device</span>
            </label>
            @if (error) {
              <p class="err">{{ error }}</p>
            }
            <button class="btn btn-primary full" type="submit" [disabled]="form.invalid || loading">
              {{ loading ? 'Signing in…' : 'Sign in as admin' }}
            </button>
          </form>

          <p class="hint hint-block">
            Six admin accounts (same password for all):
            <code>admin</code>, <code>aritra</code>, <code>arpita</code>, <code>arshiya</code>, <code>anushka</code>,
            <code>nayana</code>. Default password <code>Admin&#64;123</code> (override via
            <code>ROOMRESERVE_ADMIN_SEED_PASSWORD</code> / <code>roomreserve.seed.admin-password</code>).
          </p>
        </div>
      </div>
    </div>
  `,
  styles: `
    .back-link {
      display: inline-block;
      margin-bottom: 1rem;
      font-size: 0.88rem;
      color: rgba(232, 238, 247, 0.85);
      text-decoration: none;
    }
    .back-link:hover {
      color: var(--accent);
    }
    .full {
      width: 100%;
      margin-top: 0.35rem;
    }
    .remember-row {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      font-size: 0.88rem;
      color: var(--muted);
      margin: 0 0 0.75rem;
      cursor: pointer;
      user-select: none;
    }
    .remember-row input {
      margin-top: 0.2rem;
      accent-color: var(--accent);
    }
    .err {
      color: var(--danger);
      font-size: 0.88rem;
      margin: 0 0 0.5rem;
    }
    .hint {
      margin-top: 1.25rem;
      font-size: 0.82rem;
      color: var(--muted);
    }
    .hint-block {
      line-height: 1.5;
    }
    code {
      background: var(--surface2);
      padding: 0.1rem 0.35rem;
      border-radius: 4px;
      font-size: 0.85em;
    }
  `,
})
export class AdminLoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  showPassword = false;
  loading = false;
  error: string | null = null;

  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    rememberMe: [false],
  });

  ngOnInit(): void {
    const remembered = this.auth.readRememberedCredentials();
    if (remembered) {
      this.form.patchValue({
        username: remembered.username,
        password: remembered.password,
        rememberMe: true,
      });
    }
  }

  submit() {
    if (this.form.invalid) {
      return;
    }
    this.loading = true;
    this.error = null;
    const { username, password, rememberMe } = this.form.getRawValue();
    this.auth.login(username, password, rememberMe).subscribe({
      next: (res) => {
        if (res.role !== 'ADMIN') {
          this.auth.revokeSession().subscribe(() => {
            this.loading = false;
            this.error =
              'This account is not an administrator. Please use the customer sign-in page instead.';
          });
          return;
        }
        this.auth.saveRememberPreference(username, password, rememberMe);
        this.loading = false;
        void this.router.navigateByUrl('/dashboard');
      },
      error: () => {
        this.loading = false;
        this.error = 'Invalid username or password.';
      },
    });
  }
}
