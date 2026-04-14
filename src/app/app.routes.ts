import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { adminGuard } from './core/admin.guard';
import { guestGuard } from './core/guest.guard';

export const routes: Routes = [
  {
    path: 'welcome',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/welcome/welcome.component').then((m) => m.WelcomeComponent),
  },
  {
    path: 'admin/login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./pages/admin-login/admin-login.component').then((m) => m.AdminLoginComponent),
  },
  {
    path: 'customer',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./pages/customer-hub/customer-hub.component').then((m) => m.CustomerHubComponent),
  },
  {
    path: 'customer/signup',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/signup/signup.component').then((m) => m.SignupComponent),
  },
  {
    path: 'customer/signin',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./pages/customer-login/customer-login.component').then((m) => m.CustomerLoginComponent),
  },
  { path: 'login', redirectTo: 'customer/signin', pathMatch: 'full' },
  { path: 'signup', redirectTo: 'customer/signup', pathMatch: 'full' },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/shell.component').then((m) => m.ShellComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'rooms',
        loadComponent: () => import('./pages/rooms/rooms.component').then((m) => m.RoomsComponent),
      },
      {
        path: 'my-bookings',
        loadComponent: () =>
          import('./pages/my-bookings/my-bookings.component').then((m) => m.MyBookingsComponent),
      },
      {
        path: 'admin/rooms',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./pages/admin-rooms/admin-rooms.component').then((m) => m.AdminRoomsComponent),
      },
      {
        path: 'admin/inventory',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./pages/admin-inventory/admin-inventory.component').then((m) => m.AdminInventoryComponent),
      },
      {
        path: 'admin/customer-insights',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./pages/customer-insights/customer-insights.component').then((m) => m.CustomerInsightsComponent),
      },
      {
        path: 'approvals',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./pages/approvals/approvals.component').then((m) => m.ApprovalsComponent),
      },
      {
        path: 'maintenance',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./pages/maintenance/maintenance.component').then((m) => m.MaintenanceComponent),
      },
      {
        path: 'audit',
        canActivate: [adminGuard],
        loadComponent: () => import('./pages/audit/audit.component').then((m) => m.AuditComponent),
      },
      {
        path: 'not-found',
        loadComponent: () =>
          import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
      },
      { path: '**', redirectTo: 'not-found' },
    ],
  },
];
