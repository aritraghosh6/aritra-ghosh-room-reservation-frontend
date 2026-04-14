import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MaintenanceService } from '../../services/maintenance.service';
import { RoomService } from '../../services/room.service';
import type { MaintenanceRow, Room } from '../../models/types';
import { formatInstant, localDateTimeToIso } from '../../util/dates';

@Component({
  selector: 'app-maintenance',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="page-hero" [style.background-image]="heroBanner">
      <div class="page-hero__inner">
        <h1 class="page-title">Maintenance</h1>
        <p class="page-sub">Block rooms while they are unavailable for meetings.</p>
      </div>
    </div>

    @if (error) {
      <p class="err">{{ error }}</p>
    }

    <div class="card form-card">
      <h3>Schedule window</h3>
      <div class="field">
        <label>Room</label>
        <select [(ngModel)]="roomId" name="room">
          <option [ngValue]="null">Select…</option>
          @for (r of roomOpts(); track r.roomId) {
            <option [ngValue]="r.roomId">{{ r.name }}</option>
          }
        </select>
      </div>
      <div class="field">
        <label>Start</label>
        <input type="datetime-local" [(ngModel)]="startLocal" name="ms" />
      </div>
      <div class="field">
        <label>End</label>
        <input type="datetime-local" [(ngModel)]="endLocal" name="me" />
      </div>
      <div class="field">
        <label>Reason</label>
        <textarea [(ngModel)]="reason" name="reason"></textarea>
      </div>
      <button type="button" class="btn btn-primary" (click)="add()">Add window</button>
    </div>

    <div class="card">
      <table>
        <thead>
          <tr>
            <th>Room</th>
            <th>Start</th>
            <th>End</th>
            <th>Reason</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          @for (m of rows(); track m.maintenanceId) {
            <tr>
              <td>{{ m.roomName }}</td>
              <td>{{ formatInstant(m.startTime) }}</td>
              <td>{{ formatInstant(m.endTime) }}</td>
              <td>{{ m.reason || '—' }}</td>
              <td><button type="button" class="btn btn-danger btn-sm" (click)="remove(m.maintenanceId)">Delete</button></td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: `
    .form-card {
      margin-bottom: 1.5rem;
    }
    .form-card h3 {
      margin-top: 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
    }
    th,
    td {
      text-align: left;
      padding: 0.45rem 0.3rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    th {
      color: var(--muted);
    }
    .btn-sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.8rem;
    }
    .err {
      color: var(--danger);
    }
  `,
})
export class MaintenanceComponent {
  private readonly maint = inject(MaintenanceService);
  private readonly roomsApi = inject(RoomService);

  readonly heroBanner =
    'linear-gradient(125deg, rgba(15,20,25,0.93), rgba(251,191,36,0.15)), url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=80)';

  readonly rows = signal<MaintenanceRow[]>([]);
  readonly roomOpts = signal<Room[]>([]);
  error: string | null = null;

  roomId: number | null = null;
  startLocal = '';
  endLocal = '';
  reason = '';

  formatInstant = formatInstant;

  constructor() {
    this.roomsApi.listAllAdmin().subscribe({
      next: (r) => this.roomOpts.set(r),
      error: () => {},
    });
    this.reload();
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const local = (d: Date) =>
      `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    this.startLocal = local(now);
    this.endLocal = local(new Date(now.getTime() + 3600000));
  }

  reload() {
    this.maint.list().subscribe({
      next: (list) => this.rows.set(list),
      error: () => (this.error = 'Could not load maintenance rows.'),
    });
  }

  add() {
    if (this.roomId == null || !this.startLocal || !this.endLocal) {
      return;
    }
    this.maint
      .create({
        roomId: this.roomId,
        startTime: localDateTimeToIso(this.startLocal),
        endTime: localDateTimeToIso(this.endLocal),
        reason: this.reason || null,
      })
      .subscribe({
        next: () => {
          this.reason = '';
          this.reload();
        },
        error: (e) => {
          const msg = e?.error?.error;
          this.error = typeof msg === 'string' ? msg : 'Could not save.';
        },
      });
  }

  remove(id: number) {
    if (!confirm('Remove this maintenance window?')) {
      return;
    }
    this.maint.delete(id).subscribe({
      next: () => this.reload(),
      error: () => alert('Delete failed.'),
    });
  }
}
