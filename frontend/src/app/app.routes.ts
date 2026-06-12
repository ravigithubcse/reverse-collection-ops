import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component')
      .then(m => m.MainLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component')
          .then(m => m.DashboardComponent),
        title: 'Operations Dashboard | REVERSE'
      },
      {
        path: 'bookings/new',
        loadComponent: () => import('./features/booking/components/booking-form/booking-form.component')
          .then(m => m.BookingFormComponent),
        title: 'New Booking | REVERSE'
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
