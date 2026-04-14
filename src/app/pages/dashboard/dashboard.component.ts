import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1 class="page-title">Dashboard</h1>
    <p class="page-sub">
      Hello, {{ auth.payload()?.username }}. Plan meetings, attach shared gear, and track approvals from one place.
    </p>

    <div class="grid cols-2 tiles">
      <a class="dash-tile card-lift" routerLink="/rooms">
        <div class="dash-tile__bg" [style.--img]="'url(' + img.rooms + ')'"></div>
        <div class="dash-tile__body">
          <h3>Browse rooms</h3>
          <p>See capacity, location, and whether a manager must approve before you book.</p>
        </div>
      </a>
      <a class="dash-tile card-lift" routerLink="/my-bookings">
        <div class="dash-tile__bg" [style.--img]="'url(' + img.bookings + ')'"></div>
        <div class="dash-tile__body">
          <h3>My bookings</h3>
          <p>Review upcoming sessions and cancel if plans change.</p>
        </div>
      </a>
      @if (auth.isAdmin()) {
        <a class="dash-tile card-lift" routerLink="/admin/customer-insights">
          <div class="dash-tile__bg" [style.--img]="'url(' + img.insights + ')'"></div>
          <div class="dash-tile__body">
            <h3>Customer insights</h3>
            <p>Booking counts, resource usage, and regular customers — tabular analytics.</p>
          </div>
        </a>
        <a class="dash-tile card-lift" routerLink="/approvals">
          <div class="dash-tile__bg" [style.--img]="'url(' + img.approvals + ')'"></div>
          <div class="dash-tile__body">
            <h3>Approvals queue</h3>
            <p>Release or decline requests that need a second pair of eyes.</p>
          </div>
        </a>
        <a class="dash-tile card-lift" routerLink="/maintenance">
          <div class="dash-tile__bg" [style.--img]="'url(' + img.maintenance + ')'"></div>
          <div class="dash-tile__body">
            <h3>Maintenance windows</h3>
            <p>Block rooms while facilities work is underway.</p>
          </div>
        </a>
        <a class="dash-tile card-lift" routerLink="/admin/inventory">
          <div class="dash-tile__bg" [style.--img]="'url(' + img.inventory + ')'"></div>
          <div class="dash-tile__body">
            <h3>Inventory</h3>
            <p>Maintain shared equipment quantities across the org.</p>
          </div>
        </a>
      }
    </div>
  `,
  styles: `
    .tiles {
      align-items: stretch;
    }
    .dash-tile h3 {
      margin: 0 0 0.4rem;
      font-size: 1.12rem;
      font-weight: 700;
      text-shadow: 0 2px 14px rgba(0, 0, 0, 0.65);
    }
    .dash-tile p {
      margin: 0;
      color: rgba(232, 238, 247, 0.92);
      font-size: 0.9rem;
      line-height: 1.45;
      text-shadow: 0 1px 10px rgba(0, 0, 0, 0.55);
    }
  `,
})
export class DashboardComponent {
  readonly auth = inject(AuthService);

  readonly img = {
    rooms: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80',
    bookings: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=900&q=80',
    insights: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&q=80',
    approvals: 'https://images.unsplash.com/photo-1600880292203-75739a319be5?w=900&q=80',
    maintenance: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80',
    inventory: 'https://images.unsplash.com/photo-1454165804606-c868d41435bf?w=900&q=80',
  };
}
