import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="side">
      <div class="brand">
        <span class="logo">RR</span>
        <div>
          <div class="brand-name">RoomReserve</div>
          <div class="brand-tag">Book spaces & gear</div>
        </div>
      </div>

      <nav class="nav">
        <a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }"
          >Dashboard</a
        >
        <a routerLink="/rooms" routerLinkActive="active">Browse rooms</a>
        <a routerLink="/my-bookings" routerLinkActive="active">My bookings</a>

        @if (auth.isAdmin()) {
          <div class="sep">Administration</div>
          <a routerLink="/admin/customer-insights" routerLinkActive="active">Customer insights</a>
          <a routerLink="/admin/rooms" routerLinkActive="active">Manage rooms</a>
          <a routerLink="/admin/inventory" routerLinkActive="active">Inventory</a>
          <a routerLink="/approvals" routerLinkActive="active">Approvals</a>
          <a routerLink="/maintenance" routerLinkActive="active">Maintenance</a>
          <a routerLink="/audit" routerLinkActive="active">Audit log</a>
        }
      </nav>

      @if (auth.payload(); as u) {
        <div class="foot">
          <div class="user-line">
            <span class="dot"></span>
            <span>{{ u.username }}</span>
            <span class="role">{{ u.role }}</span>
          </div>
          <button type="button" class="btn btn-ghost out" (click)="auth.logout()">Sign out</button>
        </div>
      }
    </aside>
  `,
  styles: `
    .side {
      width: 260px;
      flex-shrink: 0;
      padding: 1.25rem 1rem 1.5rem;
      background: rgba(26, 35, 50, 0.85);
      border-right: 1px solid rgba(255, 255, 255, 0.06);
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.25rem 0.35rem;
    }
    .logo {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: linear-gradient(135deg, var(--accent) 0%, #6366f1 100%);
      display: grid;
      place-items: center;
      font-weight: 800;
      font-size: 0.95rem;
      letter-spacing: -0.05em;
    }
    .brand-name {
      font-weight: 700;
      font-size: 1.05rem;
    }
    .brand-tag {
      font-size: 0.75rem;
      color: var(--muted);
    }
    .nav {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    .nav a {
      padding: 0.55rem 0.75rem;
      border-radius: 8px;
      color: var(--muted);
      text-decoration: none;
      font-weight: 500;
      transition: background 0.12s, color 0.12s;
    }
    .nav a:hover {
      color: var(--text);
      background: var(--surface2);
    }
    .nav a.active {
      color: var(--text);
      background: rgba(61, 156, 240, 0.12);
      border: 1px solid rgba(61, 156, 240, 0.25);
    }
    .sep {
      margin-top: 0.75rem;
      margin-bottom: 0.35rem;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .foot {
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .user-line {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.88rem;
      flex-wrap: wrap;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--success);
    }
    .role {
      font-size: 0.68rem;
      font-weight: 700;
      padding: 0.15rem 0.45rem;
      border-radius: 6px;
      background: var(--surface2);
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .out {
      width: 100%;
      font-size: 0.88rem;
    }
    @media (max-width: 900px) {
      .side {
        width: 100%;
        flex-direction: row;
        flex-wrap: wrap;
        align-items: center;
      }
      .nav {
        flex-direction: row;
        flex-wrap: wrap;
        width: 100%;
      }
      .foot {
        width: 100%;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }
      .out {
        width: auto;
      }
    }
  `,
})
export class SidebarComponent {
  readonly auth = inject(AuthService);
}
