import {
  Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Booking, BookingStatus, CollectionType, Priority } from '../../../../core/models/booking.model';
import { COLLECTION_TYPE_LABELS } from '../../../../core/constants/api.constants';

@Component({
  selector: 'app-booking-table',
  standalone: true,
  imports: [
    CommonModule, MatIconModule, MatButtonModule,
    MatProgressSpinnerModule, MatTooltipModule, MatPaginatorModule
  ],
  templateUrl: './booking-table.component.html',
  styleUrls: ['./booking-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookingTableComponent {
  @Input() bookings: Booking[] = [];
  @Input() loading = false;
  @Input() totalElements = 0;
  @Input() pageSize = 20;

  @Output() viewDetail = new EventEmitter<Booking>();
  @Output() pageChange = new EventEmitter<{ page: number; size: number }>();

  columns = ['id', 'customer', 'type', 'packages', 'date', 'status', 'priority', 'actions'];

  getTypeLabel(type: CollectionType): string {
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

  isHighPriority(booking: Booking): boolean {
    return booking.priority === Priority.HIGH;
  }

  onPage(event: PageEvent): void {
    this.pageChange.emit({ page: event.pageIndex, size: event.pageSize });
  }

  trackById(_: number, b: Booking): number { return b.id; }
}
