import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="foot">
      <p>RoomReserve — meeting rooms & shared resources</p>
      <p class="muted">Use the sidebar to navigate. Session uses secure cookies when served behind HTTPS.</p>
    </footer>
  `,
  styles: `
    .foot {
      margin-top: auto;
      padding: 1rem 1.75rem 1.5rem;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      font-size: 0.82rem;
      color: var(--muted);
    }
    .foot p {
      margin: 0.2rem 0;
    }
    .muted {
      opacity: 0.85;
      font-size: 0.78rem;
    }
  `,
})
export class AppFooterComponent {}
