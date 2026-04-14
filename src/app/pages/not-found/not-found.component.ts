import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1 class="page-title">Page not found</h1>
    <p class="page-sub">That route does not exist in RoomReserve.</p>
    <a routerLink="/dashboard" class="btn btn-primary">Back to dashboard</a>
  `,
})
export class NotFoundComponent {}
