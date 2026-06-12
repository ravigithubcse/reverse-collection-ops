import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';

import { BookingService } from '../../core/services/booking.service';
import { Booking, BookingStatus, DashboardMetrics, Priority } from '../../core/models/booking.model';
import { MetricCardComponent } from './components/metric-card/metric-card.component';
import { BookingTableComponent } from './components/booking-table/booking-table.component';
import { BookingDetailDialogComponent } from './components/booking-detail-dialog/booking-detail-dialog.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatButtonModule, MatIconModule, MatSelectModule,
    MatFormFieldModule, MatInputModule, MatProgressSpinnerModule,
    MatChipsModule, MatTabsModule,
    MetricCardComponent, BookingTableComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent implements OnInit, OnDestroy {
  metrics: DashboardMetrics | null = null;
  bookings: Booking[] = [];
  totalElements = 0;
  loading = false;
  metricsLoading = false;

  // Priority Queue
  priorityQueue: Booking[] = [];
  priorityQueueTotal = 0;
  priorityQueueLoading = false;

  searchControl = new FormControl('');
  statusControl = new FormControl<BookingStatus | null>(null);

  currentPage = 0;
  pageSize = 20;

  readonly statusOptions = [
    { value: null,                    label: 'All Statuses' },
    { value: BookingStatus.PENDING,   label: 'Pending' },
    { value: BookingStatus.ASSIGNED,  label: 'Assigned' },
    { value: BookingStatus.COLLECTED, label: 'Collected' },
    { value: BookingStatus.CANCELLED, label: 'Cancelled' }
  ];

  readonly today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' });

  private destroy$ = new Subject<void>();

  constructor(
    private bookingService: BookingService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadMetrics();
    this.loadBookings();
    this.loadPriorityQueue();

    this.searchControl.valueChanges.pipe(
      debounceTime(400),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.currentPage = 0;
      this.loadBookings();
    });

    this.statusControl.valueChanges.pipe(
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.currentPage = 0;
      this.loadBookings();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadMetrics(): void {
    this.metricsLoading = true;
    this.bookingService.getDashboardMetrics().subscribe({
      next: data => {
        this.metrics = data;
        this.metricsLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.metricsLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadBookings(): void {
    this.loading = true;
    this.bookingService.getBookings({
      search: this.searchControl.value || undefined,
      status: this.statusControl.value,
      page: this.currentPage,
      size: this.pageSize
    }).subscribe({
      next: resp => {
        this.bookings = resp.data.content;
        this.totalElements = resp.data.totalElements;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadPriorityQueue(): void {
    this.priorityQueueLoading = true;
    // HIGH priority + PENDING or ASSIGNED (actionable) sorted by preferredCollectionDate asc
    this.bookingService.getBookings({
      status: BookingStatus.PENDING,
      page: 0,
      size: 50,
      sortBy: 'preferredCollectionDate',
      sortDir: 'asc'
    }).subscribe({
      next: resp => {
        // Filter HIGH priority on frontend since backend doesn't have priority filter endpoint
        this.priorityQueue = resp.data.content.filter(b => b.priority === Priority.HIGH);
        this.priorityQueueTotal = this.priorityQueue.length;
        this.priorityQueueLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.priorityQueueLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  refresh(): void {
    this.loadMetrics();
    this.loadBookings();
    this.loadPriorityQueue();
    this.snackBar.open('Dashboard refreshed', '', { duration: 1500 });
  }

  goToNewBooking(): void {
    this.router.navigate(['/bookings/new']);
  }

  openBookingDetail(booking: Booking): void {
    this.bookingService.getBookingById(booking.id).subscribe(detail => {
      const ref = this.dialog.open(BookingDetailDialogComponent, {
        width: '700px',
        maxWidth: '95vw',
        maxHeight: '90vh',
        data: { booking: detail },
        panelClass: 'detail-dialog'
      });
      ref.afterClosed().subscribe(changed => {
        if (changed) {
          this.loadMetrics();
          this.loadBookings();
          this.loadPriorityQueue();
        }
      });
    });
  }

  onPageChange(event: { page: number; size: number }): void {
    this.currentPage = event.page;
    this.pageSize = event.size;
    this.loadBookings();
  }
}
