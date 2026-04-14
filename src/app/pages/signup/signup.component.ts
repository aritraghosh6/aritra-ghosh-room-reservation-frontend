import { Component, OnInit, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { PASSWORD_RULES, passwordMeetsAllRules } from '../../util/password-policy';

function passwordStrengthValidatorFn(control: AbstractControl): ValidationErrors | null {
  const v = control.value as string;
  if (!v) {
    return null;
  }
  return passwordMeetsAllRules(v) ? null : { strength: true };
}

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-hero auth-hero--signup">
        <div class="auth-hero__overlay"></div>
        <div class="auth-hero__content">
          <a routerLink="/customer" class="back-link">← Customer home</a>
          <span class="auth-badge">RoomReserve</span>
          <h2 class="auth-hero__title">Create your customer account</h2>
          <p class="auth-hero__text">
            One account to browse rooms, attach gear to meetings, and track your bookings.
          </p>
        </div>
      </div>
      <div class="auth-panel">
        <div class="card auth-card">
          <h1 class="page-title">Sign up</h1>
          <p class="page-sub">Choose a username and a strong password. Everything is stored on the server.</p>

          <form [formGroup]="form" (ngSubmit)="submit()">
            <div class="field">
              <label for="su">Username</label>
              <input id="su" type="text" formControlName="username" autocomplete="username" />
            </div>
            <div class="field">
              <label for="em">Email <span class="optional">(optional)</span></label>
              <input id="em" type="email" formControlName="email" autocomplete="email" />
            </div>
            <div class="field">
              <label for="sp">Password</label>
              <div class="password-field-wrap">
                <input
                  id="sp"
                  [type]="showPassword ? 'text' : 'password'"
                  formControlName="password"
                  autocomplete="new-password"
                  placeholder="e.g. Meeting&#64;2026"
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
              <ul class="rules" aria-live="polite">
                @for (rule of passwordRules; track rule.id) {
                  <li [class.met]="rule.test(passwordValue)">
                    <span class="dot">{{ rule.test(passwordValue) ? '✓' : '○' }}</span>
                    {{ rule.label }}
                  </li>
                }
              </ul>
            </div>
            @if (error) {
              <p class="err">{{ error }}</p>
            }
            <button
              class="btn btn-primary full"
              type="submit"
              [disabled]="form.invalid || loading || !passwordOk"
            >
              {{ loading ? 'Creating account…' : 'Create account' }}
            </button>
          </form>

          <p class="auth-switch">
            Already registered?
            <a routerLink="/customer/signin">Sign in</a>
          </p>
        </div>
      </div>
    </div>

    @if (showSavePrompt) {
      <div class="modal-backdrop" (click)="skipSave()">
        <div class="modal card" (click)="$event.stopPropagation()">
          <h3 class="modal-title">Save your login?</h3>
          <p class="modal-text">
            You can store your username and password on this browser so the next visit is faster. Only use this on a
            device you trust.
          </p>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" (click)="confirmSave()">Save on this device</button>
            <button type="button" class="btn btn-ghost" (click)="skipSave()">No thanks</button>
          </div>
        </div>
      </div>
    }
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
    .optional {
      color: var(--muted);
      font-weight: 400;
      font-size: 0.85em;
    }
    .full {
      width: 100%;
      margin-top: 0.35rem;
    }
    .err {
      color: var(--danger);
      font-size: 0.88rem;
      margin: 0 0 0.5rem;
    }
    .rules {
      list-style: none;
      margin: 0.5rem 0 0;
      padding: 0;
      font-size: 0.8rem;
      color: var(--muted);
      line-height: 1.45;
    }
    .rules li {
      display: flex;
      gap: 0.45rem;
      align-items: flex-start;
      margin-bottom: 0.25rem;
    }
    .rules li.met {
      color: var(--success);
    }
    .dot {
      flex-shrink: 0;
      width: 1rem;
      font-size: 0.75rem;
      opacity: 0.9;
    }
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1000;
      background: rgba(0, 0, 0, 0.65);
      display: grid;
      place-items: center;
      padding: 1rem;
    }
    .modal {
      max-width: 400px;
      width: 100%;
      padding: 1.5rem 1.35rem;
    }
    .modal-title {
      margin: 0 0 0.5rem;
      font-size: 1.2rem;
    }
    .modal-text {
      margin: 0 0 1.25rem;
      color: var(--muted);
      font-size: 0.92rem;
      line-height: 1.5;
    }
    .modal-actions {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
  `,
})
export class SignupComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly passwordRules = PASSWORD_RULES;

  showPassword = false;
  loading = false;
  error: string | null = null;
  showSavePrompt = false;

  private lastUsername = '';
  private lastPassword = '';

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    email: [''],
    password: ['', [Validators.required, passwordStrengthValidatorFn]],
  });

  ngOnInit(): void {
    const remembered = this.auth.readRememberedCredentials();
    if (remembered) {
      this.form.patchValue({ username: remembered.username });
    }
  }

  get passwordValue(): string {
    return this.form.get('password')?.value ?? '';
  }

  get passwordOk(): boolean {
    return passwordMeetsAllRules(this.passwordValue);
  }

  submit() {
    if (this.form.invalid || !this.passwordOk) {
      return;
    }
    this.loading = true;
    this.error = null;
    const { username, password, email } = this.form.getRawValue();
    this.lastUsername = username;
    this.lastPassword = password;
    this.auth.register(username, password, email || undefined).subscribe({
      next: () => {
        this.loading = false;
        this.showSavePrompt = true;
      },
      error: (err) => {
        this.loading = false;
        this.error = this.registerErrorMessage(err);
      },
    });
  }

  confirmSave() {
    this.auth.persistRememberedCredentials(this.lastUsername, this.lastPassword);
    this.finishAfterPrompt();
  }

  skipSave() {
    this.auth.clearRememberedCredentials();
    this.finishAfterPrompt();
  }

  private finishAfterPrompt() {
    this.showSavePrompt = false;
    void this.router.navigateByUrl('/dashboard');
  }

  private registerErrorMessage(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      const body = err.error;
      if (body && typeof body === 'object' && 'error' in body) {
        const e = (body as { error?: unknown }).error;
        if (typeof e === 'string' && e.trim()) {
          return e.trim();
        }
      }
      if (err.status === 0) {
        return 'Cannot reach the server. Start the backend and use the dev server proxy (ng serve), or check your network.';
      }
    }
    return 'Could not create account. Try another username or fix password rules.';
  }
}
