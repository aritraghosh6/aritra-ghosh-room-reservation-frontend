import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResourceService } from '../../services/resource.service';
import type { InventoryResource } from '../../models/types';

@Component({
  selector: 'app-admin-inventory',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="page-hero" [style.background-image]="heroBanner">
      <div class="page-hero__inner">
        <h1 class="page-title">Shared resources</h1>
        <p class="page-sub">Track projectors, microphones, and other items employees can attach to bookings.</p>
      </div>
    </div>

    @if (error) {
      <p class="err">{{ error }}</p>
    }

    <div class="card form-card">
      <h3>{{ editing() ? 'Edit item' : 'New item' }}</h3>
      <div class="field">
        <label>Name</label>
        <input [(ngModel)]="draft.name" name="n" />
      </div>
      <div class="field">
        <label>Type</label>
        <input [(ngModel)]="draft.type" name="t" placeholder="AV, furniture…" />
      </div>
      <div class="field">
        <label>Quantity in stock</label>
        <input type="number" min="0" [(ngModel)]="draft.quantity" name="q" />
      </div>
      <label class="inline"><input type="checkbox" [(ngModel)]="draft.active" name="a" /> Active</label>
      <div class="actions">
        @if (editing()) {
          <button type="button" class="btn btn-ghost" (click)="reset()">Cancel</button>
        }
        <button type="button" class="btn btn-primary" (click)="save()">{{ editing() ? 'Update' : 'Create' }}</button>
      </div>
    </div>

    <div class="card">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Qty</th>
            <th>Active</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          @for (r of items(); track r.resourceId) {
            <tr>
              <td>{{ r.name }}</td>
              <td>{{ r.type || '—' }}</td>
              <td>{{ r.quantity }}</td>
              <td>{{ r.active ? 'Yes' : 'No' }}</td>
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
    .inline {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 1rem;
      color: var(--muted);
      font-size: 0.92rem;
    }
    .actions {
      display: flex;
      gap: 0.5rem;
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
      font-size: 0.82rem;
    }
    .err {
      color: var(--danger);
    }
  `,
})
export class AdminInventoryComponent {
  private readonly api = inject(ResourceService);

  readonly heroBanner =
    'linear-gradient(125deg, rgba(15,20,25,0.92), rgba(74,222,128,0.12)), url(https://images.unsplash.com/photo-1454165804606-c868d41435bf?w=1400&q=80)';

  readonly items = signal<InventoryResource[]>([]);
  readonly editing = signal<number | null>(null);
  error: string | null = null;

  draft = {
    name: '',
    type: '',
    quantity: 1,
    active: true,
  };

  constructor() {
    this.reload();
  }

  reload() {
    this.api.listAllAdmin().subscribe({
      next: (list) => this.items.set(list),
      error: () => (this.error = 'Failed to load inventory.'),
    });
  }

  edit(r: InventoryResource) {
    this.editing.set(r.resourceId);
    this.draft = {
      name: r.name,
      type: r.type || '',
      quantity: r.quantity,
      active: r.active,
    };
  }

  reset() {
    this.editing.set(null);
    this.draft = { name: '', type: '', quantity: 1, active: true };
  }

  save() {
    const body = {
      name: this.draft.name,
      type: this.draft.type || null,
      quantity: this.draft.quantity,
      active: this.draft.active,
    };
    const id = this.editing();
    const req = id ? this.api.update(id, body) : this.api.create(body);
    req.subscribe({
      next: () => {
        this.reset();
        this.reload();
      },
      error: () => (this.error = 'Save failed.'),
    });
  }
}
