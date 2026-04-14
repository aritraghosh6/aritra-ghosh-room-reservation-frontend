import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RoomService } from '../../services/room.service';
import { BookingService } from '../../services/booking.service';
import { ResourceService } from '../../services/resource.service';
import type { Room, InventoryResource } from '../../models/types';
import { localDateTimeToIso } from '../../util/dates';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="page-hero" [style.background-image]="heroBanner">
      <div class="page-hero__inner">
        <h1 class="page-title">Rooms</h1>
        <p class="page-sub">Pick a space that fits your group. Approval rules are shown on each card.</p>
      </div>
    </div>

    @if (error) {
      <p class="err">{{ error }}</p>
    }

    <div class="grid cols-2">
      @for (r of rooms(); track r.roomId) {
        <article class="card room">
          <div class="room-head">
            <h2>{{ r.name }}</h2>
            <span class="badge" [class.badge-pending]="r.requiresApproval" [class.badge-approved]="!r.requiresApproval">
              {{ r.requiresApproval ? 'Approval' : 'Instant' }}
            </span>
          </div>
          <p class="meta">{{ r.location || '—' }}</p>
          <p class="cap">Capacity: {{ r.capacity }}</p>
          <button type="button" class="btn btn-primary" (click)="open(r)">Reserve</button>
        </article>
      }
    </div>

    @if (modalRoom()) {
      <div class="overlay" (click)="close()">
        <div class="modal card" (click)="$event.stopPropagation()">
          <h2>Book {{ modalRoom()!.name }}</h2>
          <div class="field">
            <label>Start</label>
            <input type="datetime-local" [(ngModel)]="startLocal" name="start" />
          </div>
          <div class="field">
            <label>End</label>
            <input type="datetime-local" [(ngModel)]="endLocal" name="end" />
          </div>
          <div class="field">
            <label>Title</label>
            <input type="text" [(ngModel)]="title" name="title" placeholder="Weekly sync" />
          </div>
          <div class="field">
            <label>Notes</label>
            <textarea [(ngModel)]="notes" name="notes" placeholder="Optional agenda"></textarea>
          </div>
          <div class="field">
            <label>Resources (optional)</label>
            <div class="res-grid">
              @for (x of resList(); track x.resourceId) {
                <label class="res-line">
                  <span>{{ x.name }} (max {{ x.quantity }})</span>
                  <input type="number" min="0" [max]="x.quantity" [(ngModel)]="pick[x.resourceId]" [name]="'q' + x.resourceId" />
                </label>
              }
            </div>
          </div>
          @if (bookError) {
            <p class="err">{{ bookError }}</p>
          }
          <div class="actions">
            <button type="button" class="btn btn-ghost" (click)="close()">Cancel</button>
            <button type="button" class="btn btn-primary" [disabled]="submitting" (click)="confirm()">
              {{ submitting ? 'Saving…' : 'Confirm' }}
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styles: `
    .room-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 0.75rem;
    }
    .room h2 {
      margin: 0;
      font-size: 1.2rem;
    }
    .meta {
      color: var(--muted);
      margin: 0.35rem 0;
      font-size: 0.92rem;
    }
    .cap {
      margin: 0 0 1rem;
      font-size: 0.9rem;
    }
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.55);
      display: grid;
      place-items: center;
      padding: 1rem;
      z-index: 50;
    }
    .modal {
      width: min(480px, 100%);
      max-height: 90vh;
      overflow: auto;
    }
    .modal h2 {
      margin-top: 0;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }
    .err {
      color: var(--danger);
      font-size: 0.88rem;
    }
    .res-grid {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .res-line {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      font-size: 0.88rem;
      color: var(--muted);
    }
    .res-line input {
      width: 72px;
    }
  `,
})
export class RoomsComponent {
  private readonly roomsApi = inject(RoomService);
  private readonly bookings = inject(BookingService);
  private readonly resources = inject(ResourceService);

  readonly heroBanner =
    'linear-gradient(125deg, rgba(15,20,25,0.92), rgba(26,35,50,0.78)), url(https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1400&q=80)';

  readonly rooms = signal<Room[]>([]);
  readonly resList = signal<InventoryResource[]>([]);
  error: string | null = null;

  modalRoom = signal<Room | null>(null);
  startLocal = '';
  endLocal = '';
  title = '';
  notes = '';
  pick: Record<number, number> = {};
  bookError: string | null = null;
  submitting = false;

  constructor() {
    this.roomsApi.listActive().subscribe({
      next: (list) => this.rooms.set(list),
      error: () => (this.error = 'Could not load rooms. Is the API running?'),
    });
    this.resources.listActive().subscribe({
      next: (list) => {
        this.resList.set(list);
        for (const r of list) {
          this.pick[r.resourceId] = 0;
        }
      },
      error: () => {},
    });
  }

  open(r: Room) {
    this.modalRoom.set(r);
    this.bookError = null;
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const local = (d: Date) =>
      `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    this.startLocal = local(now);
    const end = new Date(now.getTime() + 60 * 60 * 1000);
    this.endLocal = local(end);
    this.title = '';
    this.notes = '';
    for (const x of this.resList()) {
      this.pick[x.resourceId] = 0;
    }
  }

  close() {
    this.modalRoom.set(null);
  }

  confirm() {
    const room = this.modalRoom();
    if (!room || !this.startLocal || !this.endLocal) {
      return;
    }
    const startIso = localDateTimeToIso(this.startLocal);
    const endIso = localDateTimeToIso(this.endLocal);
    if (new Date(endIso) <= new Date(startIso)) {
      this.bookError = 'End time must be after start time.';
      return;
    }
    const lines = Object.entries(this.pick)
      .map(([k, v]) => ({ resourceId: +k, quantity: v }))
      .filter((x) => x.quantity > 0);
    this.submitting = true;
    this.bookError = null;
    this.bookings
      .create({
        roomId: room.roomId,
        startTime: startIso,
        endTime: endIso,
        meetingTitle: this.title || null,
        description: this.notes || null,
        resources: lines.length ? lines : undefined,
      })
      .subscribe({
        next: () => {
          this.submitting = false;
          this.close();
        },
        error: (e) => {
          this.submitting = false;
          const msg = e?.error?.error;
          this.bookError = typeof msg === 'string' ? msg : 'Booking failed.';
        },
      });
  }

}
