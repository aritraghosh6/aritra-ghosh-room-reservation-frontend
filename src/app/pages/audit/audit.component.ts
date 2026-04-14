import { Component, inject, signal } from '@angular/core';
import { AuditService } from '../../services/audit.service';
import type { AuditRow } from '../../models/types';
import { formatInstant } from '../../util/dates';

@Component({
  selector: 'app-audit',
  standalone: true,
  template: `
    <div class="page-hero" [style.background-image]="heroBanner">
      <div class="page-hero__inner">
        <h1 class="page-title">Audit log</h1>
        <p class="page-sub">Recent changes recorded by the booking service (latest 200 entries).</p>
      </div>
    </div>

    @if (error) {
      <p class="err">{{ error }}</p>
    }

    <div class="card scroll">
      <table>
        <thead>
          <tr>
            <th>When</th>
            <th>User</th>
            <th>Action</th>
            <th>Entity</th>
            <th>Id</th>
          </tr>
        </thead>
        <tbody>
          @for (a of rows(); track a.logId) {
            <tr>
              <td>{{ formatInstant(a.timestamp) }}</td>
              <td>{{ a.username || '—' }}</td>
              <td>{{ a.actionType }}</td>
              <td>{{ a.entityType }}</td>
              <td>{{ a.entityId ?? '—' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: `
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.85rem;
    }
    th,
    td {
      text-align: left;
      padding: 0.4rem 0.35rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    th {
      color: var(--muted);
      position: sticky;
      top: 0;
      background: var(--surface);
    }
    .scroll {
      overflow: auto;
      max-height: min(70vh, 640px);
    }
    .err {
      color: var(--danger);
    }
  `,
})
export class AuditComponent {
  private readonly audit = inject(AuditService);

  readonly heroBanner =
    'linear-gradient(125deg, rgba(15,20,25,0.94), rgba(139,155,180,0.2)), url(https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1400&q=80)';

  readonly rows = signal<AuditRow[]>([]);
  error: string | null = null;

  formatInstant = formatInstant;

  constructor() {
    this.audit.recent().subscribe({
      next: (list) => this.rows.set(list),
      error: () => (this.error = 'Unable to load audit entries.'),
    });
  }
}
