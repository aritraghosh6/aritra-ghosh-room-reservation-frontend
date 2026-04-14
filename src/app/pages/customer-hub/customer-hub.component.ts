import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-customer-hub',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="chub">
      <div class="chub-bg"></div>
      <a routerLink="/welcome" class="chub-back">← Back to start</a>

      <div class="chub-hero">
        <div
          class="chub-hero__visual"
          style="background-image: url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=80')"
        >
          <div class="chub-hero__veil"></div>
        </div>
        <div class="chub-hero__text">
          <span class="auth-badge">Customers</span>
          <h1>Book rooms in seconds</h1>
          <p>
            New here? Create an account. Returning? Jump straight into your dashboard — we can remember your login on
            this device if you choose.
          </p>
        </div>
      </div>

      <div class="chub-actions card">
        <h2 class="chub-actions__title">Get started</h2>
        <p class="chub-actions__sub">Pick an option below.</p>
        <div class="chub-btns">
          <a class="btn btn-primary chub-btn" routerLink="/customer/signup">Sign up</a>
          <a class="btn btn-ghost chub-btn" routerLink="/customer/signin">Sign in</a>
        </div>
      </div>
    </div>
  `,
  styles: `
    .chub {
      position: relative;
      min-height: 100vh;
      padding: 1.5rem 1.25rem 2.5rem;
      max-width: 720px;
      margin: 0 auto;
    }
    .chub-bg {
      position: fixed;
      inset: 0;
      z-index: -1;
      background: var(--bg);
      opacity: 1;
    }
    .chub-back {
      display: inline-block;
      margin-bottom: 1.25rem;
      font-size: 0.9rem;
      color: var(--muted);
      text-decoration: none;
    }
    .chub-back:hover {
      color: var(--accent);
    }
    .chub-hero {
      border-radius: var(--radius);
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.08);
      margin-bottom: 1.5rem;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
    }
    .chub-hero__visual {
      height: 200px;
      background-size: cover;
      background-position: center;
      position: relative;
    }
    .chub-hero__veil {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 0%, rgba(15, 20, 25, 0.85) 100%);
    }
    .chub-hero__text {
      padding: 1.5rem 1.35rem 1.65rem;
      margin-top: -3rem;
      position: relative;
      z-index: 1;
    }
    .chub-hero__text h1 {
      margin: 0.35rem 0 0.5rem;
      font-size: 1.65rem;
      letter-spacing: -0.02em;
    }
    .chub-hero__text p {
      margin: 0;
      color: var(--muted);
      line-height: 1.55;
      font-size: 0.95rem;
    }
    .chub-actions {
      padding: 1.5rem 1.35rem 1.65rem;
    }
    .chub-actions__title {
      margin: 0 0 0.25rem;
      font-size: 1.25rem;
    }
    .chub-actions__sub {
      margin: 0 0 1.25rem;
      color: var(--muted);
      font-size: 0.92rem;
    }
    .chub-btns {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .chub-btn {
      flex: 1;
      min-width: 140px;
      text-align: center;
      text-decoration: none;
      padding: 0.65rem 1.2rem;
    }
  `,
})
export class CustomerHubComponent {}
