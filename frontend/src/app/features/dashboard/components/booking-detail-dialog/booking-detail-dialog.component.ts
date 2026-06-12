import { Component, Inject, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Booking, BookingStatus, ActivityType, Priority } from '../../../../core/models/booking.model';
import { BookingService } from '../../../../core/services/booking.service';
import { AssignDialogComponent } from '../assign-dialog/assign-dialog.component';
import { StatusDialogComponent } from '../status-dialog/status-dialog.component';
import { COLLECTION_TYPE_LABELS } from '../../../../core/constants/api.constants';

@Component({
  selector: 'app-booking-detail-dialog',
  standalone: true,
  imports: [
    CommonModule, MatDialogModule, MatButtonModule, MatIconModule,
    MatDividerModule, MatChipsModule, MatProgressSpinnerModule
  ],
  templateUrl: './booking-detail-dialog.component.html',
  styleUrls: ['./booking-detail-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookingDetailDialogComponent implements OnInit {
  booking: Booking;
  changed = false;

  readonly ActivityType = ActivityType;
  readonly BookingStatus = BookingStatus;
  readonly Priority = Priority;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { booking: Booking },
    private dialogRef: MatDialogRef<BookingDetailDialogComponent>,
    private bookingService: BookingService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {
    this.booking = data.booking;
  }

  ngOnInit(): void {}

  getTypeLabel(type: string): string {
    return COLLECTION_TYPE_LABELS[type] ?? type;
  }

  getStatusClass(status: BookingStatus): string {
    const map: Record<BookingStatus, string> = {
      [BookingStatus.PENDING]:   'status-pending',
      [BookingStatus.ASSIGNED]:  'status-assigned',
      [BookingStatus.COLLECTED]: 'status-collected',
      [BookingStatus.CANCELLED]: 'status-cancelled'
    };
    return map[status] ?? '';
  }

  getActivityIcon(type: ActivityType): string {
    const map: Record<ActivityType, string> = {
      [ActivityType.BOOKING_CREATED]:     'add_circle',
      [ActivityType.ASSIGNED]:            'assignment_ind',
      [ActivityType.STATUS_UPDATED]:      'update',
      [ActivityType.COLLECTION_COMPLETED]:'check_circle',
      [ActivityType.BOOKING_CANCELLED]:   'cancel'
    };
    return map[type] ?? 'info';
  }

  getActivityColor(type: ActivityType): string {
    const map: Record<ActivityType, string> = {
      [ActivityType.BOOKING_CREATED]:     '#6366f1',
      [ActivityType.ASSIGNED]:            '#3b82f6',
      [ActivityType.STATUS_UPDATED]:      '#f59e0b',
      [ActivityType.COLLECTION_COMPLETED]:'#22c55e',
      [ActivityType.BOOKING_CANCELLED]:   '#ef4444'
    };
    return map[type] ?? '#9ca3af';
  }

  canAssign(): boolean {
    return this.booking.status !== BookingStatus.COLLECTED && this.booking.status !== BookingStatus.CANCELLED;
  }

  canUpdateStatus(): boolean {
    return this.booking.status !== BookingStatus.COLLECTED && this.booking.status !== BookingStatus.CANCELLED;
  }

  openAssignDialog(): void {
    const ref = this.dialog.open(AssignDialogComponent, {
      width: '420px',
      data: { booking: this.booking }
    });
    ref.afterClosed().subscribe((result) => {
      if (result) {
        this.bookingService.assignBooking(this.booking.id, result).subscribe({
          next: updated => {
            this.booking = updated;
            this.changed = true;
            this.snackBar.open('Booking assigned successfully', '', { duration: 3000 });
            this.cdr.markForCheck();
          }
        });
      }
    });
  }

  openStatusDialog(): void {
    const ref = this.dialog.open(StatusDialogComponent, {
      width: '380px',
      data: { booking: this.booking }
    });
    ref.afterClosed().subscribe((result) => {
      if (result) {
        this.bookingService.updateStatus(this.booking.id, { status: result }).subscribe({
          next: updated => {
            this.booking = updated;
            this.changed = true;
            this.snackBar.open('Status updated successfully', '', { duration: 3000 });
            this.cdr.markForCheck();
          }
        });
      }
    });
  }

  close(): void {
    this.dialogRef.close(this.changed);
  }
}
