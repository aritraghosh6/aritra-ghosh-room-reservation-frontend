import { Component, inject, signal } from '@angular/core';
import { ApprovalService } from '../../services/approval.service';
import { BookingService } from '../../services/booking.service';
import type { Booking } from '../../models/types';
import { formatInstant } from '../../util/dates';

@Component({
  selector: 'app-approvals',
  standalone: true,
  template: `
    <div class="page-hero" [style.background-image]="heroBanner">
      <div class="page-hero__inner">
        <h1 class="page-title">Approvals</h1>
        <p class="page-sub">Pending bookings for rooms that require a manager sign-off.</p>
      </div>
    </div>

    @if (error) {
      <p class="err">{{ error }}</p>
    }

    <div class="stack">
      @for (b of list(); track b.bookingId) {
        <article class="card row">
          <div>
            <h2>{{ b.meetingTitle || 'Untitled' }}</h2>
            <p class="meta">
              {{ b.roomName }} · requested by {{ b.username }}<br />
              {{ formatInstant(b.startTime) }} – {{ formatInstant(b.endTime) }}
            </p>
          </div>
          <div class="side">
            <button type="button" class="btn btn-primary btn-sm" (click)="decide(b, 'APPROVED')">Approve</button>
            <button type="button" class="btn btn-danger btn-sm" (click)="decide(b, 'REJECTED')">Reject</button>
          </div>
        </article>
      }
    </div>

    @if (!list().length && !loading()) {
      <p class="muted">No pending approvals. You are all caught up.</p>
    }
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
    }
    .row h2 {
      margin: 0 0 0.35rem;
      font-size: 1.1rem;
    }
    .meta {
      margin: 0;
      color: var(--muted);
      font-size: 0.9rem;
      line-height: 1.45;
    }
    .side {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
    }
    .btn-sm {
      padding: 0.4rem 0.75rem;
      font-size: 0.85rem;
    }
    .muted {
      color: var(--muted);
    }
    .err {
      color: var(--danger);
    }
  `,
})
export class ApprovalsComponent {
  private readonly approvals = inject(ApprovalService);
  private readonly bookings = inject(BookingService);

  readonly heroBanner =
    'linear-gradient(125deg, rgba(15,20,25,0.92), rgba(61,156,240,0.3)), url(https://images.unsplash.com/photo-1600880292203-75739a319be5?w=1400&q=80)';

  readonly list = signal<Booking[]>([]);
  readonly loading = signal(true);
  error: string | null = null;

  formatInstant = formatInstant;

  constructor() {
    this.reload();
  }

  reload() {
    this.loading.set(true);
    this.bookings.pending().subscribe({
      next: (rows) => {
        this.list.set(rows);
        this.loading.set(false);
      },
      error: () => {
        this.error = 'Could not load queue.';
        this.loading.set(false);
      },
    });
  }

  decide(b: Booking, status: 'APPROVED' | 'REJECTED') {
    const comments = window.prompt('Optional comment for the requester:', '') ?? '';
    this.approvals.decide(b.bookingId, status, comments || null).subscribe({
      next: () => this.reload(),
      error: (e) => {
        const msg = e?.error?.error;
        alert(typeof msg === 'string' ? msg : 'Action failed.');
      },
    });
  }
}
