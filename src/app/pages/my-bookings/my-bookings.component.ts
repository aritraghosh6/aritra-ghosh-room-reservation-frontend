import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import type { Booking } from '../../models/types';
import { formatInstant } from '../../util/dates';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page-hero" [style.background-image]="heroBanner">
      <div class="page-hero__inner">
        <h1 class="page-title">My bookings</h1>
        <p class="page-sub">Track status for each reservation. You can cancel your own active bookings.</p>
      </div>
    </div>

    @if (error) {
      <p class="err">{{ error }}</p>
    }

    @if (!list().length && !loading()) {
      <p class="muted">No bookings yet. Visit <a routerLink="/rooms">Browse rooms</a> to create one.</p>
    }

    <div class="stack">
      @for (b of list(); track b.bookingId) {
        <article class="card row">
          <div>
            <h2>{{ b.meetingTitle || 'Untitled meeting' }}</h2>
            <p class="meta">{{ b.roomName }} · {{ formatInstant(b.startTime) }} – {{ formatInstant(b.endTime) }}</p>
            @if (b.resources.length) {
              <p class="res">
                Gear:
                @for (r of b.resources; track r.resourceId) {
                  <span>{{ r.resourceName }} ×{{ r.quantity }}</span>
                }
              </p>
            }
          </div>
          <div class="side">
            <span
              class="badge"
              [class.badge-pending]="b.status === 'PENDING'"
              [class.badge-approved]="b.status === 'APPROVED'"
              [class.badge-rejected]="b.status === 'REJECTED'"
              [class.badge-cancelled]="b.status === 'CANCELLED'"
              >{{ b.status }}</span
            >
            @if (b.status === 'PENDING' || b.status === 'APPROVED') {
              <button type="button" class="btn btn-danger btn-sm" (click)="cancel(b.bookingId)">Cancel</button>
            }
          </div>
        </article>
      }
    </div>
  `,
  styles: `
    .stack {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .row {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
      align-items: flex-start;
    }
    .row h2 {
      margin: 0 0 0.35rem;
      font-size: 1.1rem;
    }
    .meta {
      margin: 0;
      color: var(--muted);
      font-size: 0.9rem;
    }
    .res {
      margin: 0.5rem 0 0;
      font-size: 0.85rem;
      color: var(--muted);
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem 0.75rem;
    }
    .side {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.5rem;
    }
    .btn-sm {
      padding: 0.35rem 0.65rem;
      font-size: 0.82rem;
    }
    .muted {
      color: var(--muted);
    }
    .err {
      color: var(--danger);
    }
  `,
})
export class MyBookingsComponent {
  private readonly bookings = inject(BookingService);

  readonly heroBanner =
    'linear-gradient(125deg, rgba(15,20,25,0.92), rgba(30,58,95,0.65)), url(https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1400&q=80)';

  readonly list = signal<Booking[]>([]);
  readonly loading = signal(true);
  error: string | null = null;

  constructor() {
    this.reload();
  }

  reload() {
    this.loading.set(true);
    this.bookings.mine().subscribe({
      next: (rows) => {
        this.list.set(rows);
        this.loading.set(false);
      },
      error: () => {
        this.error = 'Unable to load bookings.';
        this.loading.set(false);
      },
    });
  }

  cancel(id: number) {
    if (!confirm('Cancel this booking?')) {
      return;
    }
    this.bookings.cancel(id).subscribe({
      next: () => this.reload(),
      error: () => alert('Could not cancel.'),
    });
  }

  formatInstant = formatInstant;
}
