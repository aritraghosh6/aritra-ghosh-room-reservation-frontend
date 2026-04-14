import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../components/sidebar.component';
import { AppFooterComponent } from '../components/app-footer.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, AppFooterComponent],
  template: `
    <div class="shell">
      <app-sidebar />
      <div class="shell-body">
        <div class="shell-main">
          <router-outlet />
        </div>
        <app-footer />
      </div>
    </div>
  `,
  styles: `
    .shell {
      display: flex;
      min-height: 100vh;
    }
    .shell-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .shell-main {
      flex: 1;
      padding: 1.5rem 1.75rem 1rem;
      overflow-x: hidden;
    }
    @media (max-width: 900px) {
      .shell {
        flex-direction: column;
      }
      .shell-main {
        padding: 1rem;
      }
    }
  `,
})
export class ShellComponent {}
