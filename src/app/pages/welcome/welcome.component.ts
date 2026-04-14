import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="welcome">
      <div class="welcome-bg"></div>
      <header class="welcome-head">
        <span class="welcome-logo">RR</span>
        <div>
          <div class="welcome-brand">RoomReserve</div>
          <div class="welcome-tag">Meeting rooms & shared resources</div>
        </div>
      </header>

      <h1 class="welcome-title">How would you like to continue?</h1>
      <p class="welcome-lead">
        Choose <strong>Administrator</strong> for approvals, inventory, and analytics — or <strong>Customer</strong> to
        book spaces and manage your own meetings.
      </p>

      <div class="welcome-grid">
        <a class="welcome-card" routerLink="/admin/login">
          <div
            class="welcome-card__img"
            style="background-image: url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=900&q=80')"
          ></div>
          <div class="welcome-card__body">
            <span class="welcome-pill">Staff</span>
            <h2>Administrator</h2>
            <p>Sign in to manage rooms, review bookings, maintenance, and customer activity reports.</p>
            <span class="welcome-cta">Admin sign in →</span>
          </div>
        </a>

        <a class="welcome-card" routerLink="/customer">
          <div
            class="welcome-card__img"
            style="background-image: url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=80')"
          ></div>
          <div class="welcome-card__body">
            <span class="welcome-pill">Book &amp; meet</span>
            <h2>Customer</h2>
            <p>Browse rooms, create bookings, and track your sessions — sign up or sign in as a customer.</p>
            <span class="welcome-cta">Continue as customer →</span>
          </div>
        </a>
      </div>
    </div>
  `,
  styles: `
    .welcome {
      position: relative;
      min-height: 100vh;
      padding: 2rem 1.25rem 3rem;
      max-width: 1100px;
      margin: 0 auto;
    }
    .welcome-bg {
      position: fixed;
      inset: 0;
      z-index: -1;
      background:
        radial-gradient(ellipse 90% 70% at 50% -30%, rgba(61, 156, 240, 0.2), transparent 55%),
        radial-gradient(ellipse 60% 50% at 100% 50%, rgba(99, 102, 241, 0.12), transparent 45%),
        var(--bg);
      pointer-events: none;
    }
    .welcome-head {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      margin-bottom: 2.5rem;
    }
    .welcome-logo {
      width: 48px;
      height: 48px;
      border-radius: 14px;
      background: linear-gradient(135deg, var(--accent) 0%, #6366f1 100%);
      display: grid;
      place-items: center;
      font-weight: 800;
      font-size: 1rem;
    }
    .welcome-brand {
      font-weight: 700;
      font-size: 1.15rem;
    }
    .welcome-tag {
      font-size: 0.8rem;
      color: var(--muted);
    }
    .welcome-title {
      margin: 0 0 0.5rem;
      font-size: clamp(1.65rem, 4vw, 2.15rem);
      letter-spacing: -0.03em;
    }
    .welcome-lead {
      margin: 0 0 2rem;
      max-width: 42rem;
      color: var(--muted);
      line-height: 1.55;
      font-size: 1rem;
    }
    .welcome-lead strong {
      color: var(--text);
      font-weight: 600;
    }
    .welcome-grid {
      display: grid;
      gap: 1.25rem;
    }
    @media (min-width: 800px) {
      .welcome-grid {
        grid-template-columns: 1fr 1fr;
        gap: 1.5rem;
      }
    }
    .welcome-card {
      display: flex;
      flex-direction: column;
      border-radius: var(--radius);
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: var(--surface);
      text-decoration: none;
      color: inherit;
      box-shadow: 0 16px 48px rgba(0, 0, 0, 0.4);
      transition:
        transform 0.25s ease,
        box-shadow 0.25s ease,
        border-color 0.25s ease;
    }
    .welcome-card:hover {
      transform: translateY(-6px) scale(1.01);
      box-shadow: 0 24px 56px rgba(0, 0, 0, 0.5);
      border-color: rgba(61, 156, 240, 0.35);
    }
    .welcome-card__img {
      height: 160px;
      background-size: cover;
      background-position: center;
    }
    .welcome-card__body {
      padding: 1.35rem 1.4rem 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      flex: 1;
    }
    .welcome-pill {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--accent);
    }
    .welcome-card h2 {
      margin: 0;
      font-size: 1.35rem;
    }
    .welcome-card p {
      margin: 0;
      color: var(--muted);
      font-size: 0.92rem;
      line-height: 1.5;
      flex: 1;
    }
    .welcome-cta {
      margin-top: 0.75rem;
      font-weight: 600;
      color: var(--accent);
      font-size: 0.95rem;
    }
  `,
})
export class WelcomeComponent {}
