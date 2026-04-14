import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RoomService } from '../../services/room.service';
import type { Room } from '../../models/types';

@Component({
  selector: 'app-admin-rooms',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="page-hero" [style.background-image]="heroBanner">
      <div class="page-hero__inner">
        <h1 class="page-title">Manage rooms</h1>
        <p class="page-sub">Create or update bookable spaces and whether they need approval.</p>
      </div>
    </div>

    @if (error) {
      <p class="err">{{ error }}</p>
    }

    <div class="card form-card">
      <h3>{{ editing() ? 'Edit room' : 'New room' }}</h3>
      <div class="field">
        <label>Name</label>
        <input [(ngModel)]="draft.name" name="name" />
      </div>
      <div class="field">
        <label>Location</label>
        <input [(ngModel)]="draft.location" name="loc" />
      </div>
      <div class="field">
        <label>Capacity</label>
        <input type="number" min="1" [(ngModel)]="draft.capacity" name="cap" />
      </div>
      <div class="checks">
        <label><input type="checkbox" [(ngModel)]="draft.active" name="act" /> Active</label>
        <label
          ><input type="checkbox" [(ngModel)]="draft.requiresApproval" name="appr" /> Requires approval</label
        >
      </div>
      <div class="actions">
        @if (editing()) {
          <button type="button" class="btn btn-ghost" (click)="reset()">Cancel edit</button>
        }
        <button type="button" class="btn btn-primary" (click)="save()">{{ editing() ? 'Update' : 'Create' }}</button>
      </div>
    </div>

    <div class="card table-card">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Location</th>
            <th>Cap</th>
            <th>Active</th>
            <th>Approval</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          @for (r of rooms(); track r.roomId) {
            <tr>
              <td>{{ r.name }}</td>
              <td>{{ r.location || '—' }}</td>
              <td>{{ r.capacity }}</td>
              <td>{{ r.active ? 'Yes' : 'No' }}</td>
              <td>{{ r.requiresApproval ? 'Yes' : 'No' }}</td>
              <td><button type="button" class="btn btn-ghost btn-sm" (click)="edit(r)">Edit</button></td>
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
    .checks {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 1rem;
      font-size: 0.92rem;
      color: var(--muted);
    }
    .actions {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.92rem;
    }
    th,
    td {
      text-align: left;
      padding: 0.5rem 0.35rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    th {
      color: var(--muted);
      font-weight: 600;
    }
    .btn-sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.82rem;
    }
    .err {
      color: var(--danger);
    }
  `,
})
export class AdminRoomsComponent {
  private readonly roomsApi = inject(RoomService);

  readonly heroBanner =
    'linear-gradient(125deg, rgba(15,20,25,0.93), rgba(99,102,241,0.35)), url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80)';

  readonly rooms = signal<Room[]>([]);
  readonly editing = signal<number | null>(null);
  error: string | null = null;

  draft = {
    name: '',
    location: '',
    capacity: 8,
    active: true,
    requiresApproval: false,
  };

  constructor() {
    this.reload();
  }

  reload() {
    this.roomsApi.listAllAdmin().subscribe({
      next: (list) => this.rooms.set(list),
      error: () => (this.error = 'Failed to load rooms.'),
    });
  }

  edit(r: Room) {
    this.editing.set(r.roomId);
    this.draft = {
      name: r.name,
      location: r.location || '',
      capacity: r.capacity,
      active: r.active,
      requiresApproval: r.requiresApproval,
    };
  }

  reset() {
    this.editing.set(null);
    this.draft = {
      name: '',
      location: '',
      capacity: 8,
      active: true,
      requiresApproval: false,
    };
  }

  save() {
    const body = {
      name: this.draft.name,
      location: this.draft.location || null,
      capacity: this.draft.capacity,
      active: this.draft.active,
      requiresApproval: this.draft.requiresApproval,
    };
    const id = this.editing();
    const req = id ? this.roomsApi.update(id, body) : this.roomsApi.create(body);
    req.subscribe({
      next: () => {
        this.reset();
        this.reload();
      },
      error: () => (this.error = 'Save failed.'),
    });
  }
}
