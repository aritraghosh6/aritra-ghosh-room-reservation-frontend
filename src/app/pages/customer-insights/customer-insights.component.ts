import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { API_BASE_URL } from '../../core/api.config';
import type { CustomerInsight } from '../../models/types';

@Component({
  selector: 'app-customer-insights',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    <div class="insights">
      <div class="page-hero" [style.background-image]="heroBanner">
        <div class="page-hero__inner">
          <span class="insights-pill">Admin · Analytics</span>
          <h1 class="page-title">Customer activity</h1>
          <p class="insights-lead page-sub">
            See how often each customer books, which shared resources they use, and who looks like a
            <strong>regular</strong> visitor (3+ bookings).
          </p>
        </div>
      </div>

      @if (error) {
        <p class="err">{{ error }}</p>
      } @else if (loading) {
        <p class="muted">Loading insights…</p>
      } @else {
        <div class="table-wrap card">
          <table class="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Regular</th>
                <th>Total</th>
                <th>Approved</th>
                <th>Pending</th>
                <th>Ended / cancelled</th>
                <th>Last booking</th>
                <th>Resources used (totals)</th>
              </tr>
            </thead>
            <tbody>
              @for (row of rows; track row.userId) {
                <tr>
                  <td>
                    <strong>{{ row.username }}</strong>
                    <span class="uid">#{{ row.userId }}</span>
                  </td>
                  <td>{{ row.email ?? '—' }}</td>
                  <td>
                    @if (row.regularCustomer) {
                      <span class="badge badge-approved">Regular</span>
                    } @else {
                      <span class="badge" style="background: rgba(139,155,180,0.15); color: var(--muted)">New</span>
                    }
                  </td>
                  <td>{{ row.totalBookings }}</td>
                  <td>{{ row.approvedBookings }}</td>
                  <td>{{ row.pendingBookings }}</td>
                  <td>{{ row.rejectedOrCancelledBookings }}</td>
                  <td class="nowrap">
                    @if (row.lastBookingAt) {
                      {{ row.lastBookingAt | date: 'medium' }}
                    } @else {
                      —
                    }
                  </td>
                  <td class="res-cell">{{ row.resourcesUsedSummary }}</td>
                </tr>
              }
            </tbody>
          </table>
          @if (rows.length === 0) {
            <p class="empty">No customer accounts yet — encourage sign-ups from the customer portal.</p>
          }
        </div>
      }

      <p class="back">
        <a routerLink="/dashboard">← Dashboard</a>
      </p>
    </div>
  `,
  styles: `
    .insights {
      max-width: 100%;
    }
    .insights .page-hero {
      margin-bottom: 1.5rem;
    }
    .insights-pill {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--accent);
    }
    .insights-lead {
      margin-top: 0.5rem;
      color: rgba(232, 238, 247, 0.88);
      line-height: 1.55;
    }
    .insights-lead strong {
      color: var(--success);
      font-weight: 600;
    }
    .table-wrap {
      padding: 0;
      overflow-x: auto;
    }
    .data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.88rem;
    }
    .data-table th,
    .data-table td {
      padding: 0.75rem 1rem;
      text-align: left;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      vertical-align: top;
    }
    .data-table th {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted);
      font-weight: 700;
      white-space: nowrap;
    }
    .data-table tbody tr:hover {
      background: rgba(255, 255, 255, 0.03);
    }
    .uid {
      display: block;
      font-size: 0.75rem;
      color: var(--muted);
      font-weight: 400;
    }
    .nowrap {
      white-space: nowrap;
    }
    .res-cell {
      max-width: 280px;
      line-height: 1.4;
    }
    .err {
      color: var(--danger);
    }
    .muted {
      color: var(--muted);
    }
    .empty {
      padding: 1rem 1.25rem;
      margin: 0;
      color: var(--muted);
    }
    .back {
      margin-top: 1.5rem;
    }
    .back a {
      color: var(--muted);
      text-decoration: none;
      font-size: 0.92rem;
    }
    .back a:hover {
      color: var(--accent);
    }
  `,
})
export class CustomerInsightsComponent implements OnInit {
  private readonly http = inject(HttpClient);

  readonly heroBanner =
    'linear-gradient(135deg, rgba(15,20,25,0.92), rgba(30,58,95,0.55)), url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&q=80)';

  rows: CustomerInsight[] = [];
  loading = true;
  error: string | null = null;

  ngOnInit(): void {
    this.http.get<CustomerInsight[]>(`${API_BASE_URL}/admin/customer-insights`, { withCredentials: true }).subscribe({
      next: (data) => {
        this.rows = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'Could not load customer insights (admin only).';
      },
    });
  }
}
