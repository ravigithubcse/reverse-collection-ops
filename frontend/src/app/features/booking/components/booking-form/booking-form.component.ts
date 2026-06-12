import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';

import { BookingService } from '../../../../core/services/booking.service';
import { CollectionType } from '../../../../core/models/booking.model';
import { COLLECTION_TYPE_LABELS, HIGH_PRIORITY_THRESHOLD } from '../../../../core/constants/api.constants';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatButtonModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatDatepickerModule, MatNativeDateModule,
    MatIconModule, MatProgressSpinnerModule, MatDividerModule
  ],
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.scss']
})
export class BookingFormComponent implements OnInit {
  form!: FormGroup;
  submitting = false;
  minDate = new Date();

  readonly collectionTypes = Object.entries(COLLECTION_TYPE_LABELS).map(([value, label]) => ({
    value: value as CollectionType,
    label
  }));

  get isHighPriority(): boolean {
    const count = this.form?.get('estimatedPackageCount')?.value;
    return count > HIGH_PRIORITY_THRESHOLD;
  }

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      customerName:           ['', [Validators.required, Validators.maxLength(150)]],
      phoneNumber:            ['', [Validators.required, Validators.maxLength(20)]],
      email:                  ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
      address:                ['', [Validators.required, Validators.maxLength(500)]],
      collectionType:         [null, Validators.required],
      estimatedPackageCount:  [null, [Validators.required, Validators.min(1)]],
      preferredCollectionDate:[null, Validators.required],
      notes:                  ['', Validators.maxLength(1000)]
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;
    const value = this.form.value;
    const date: Date = value.preferredCollectionDate;
    const payload = {
      ...value,
      estimatedPackageCount: Number(value.estimatedPackageCount),
      preferredCollectionDate: date.toISOString().split('T')[0]
    };

    this.bookingService.createBooking(payload).subscribe({
      next: booking => {
        this.submitting = false;
        this.snackBar.open(
          `Booking #${booking.id} created${this.isHighPriority ? ' — marked HIGH PRIORITY' : ''}!`,
          'Go to Dashboard',
          { duration: 5000 }
        ).onAction().subscribe(() => this.router.navigate(['/dashboard']));
        this.form.reset();
      },
      error: () => {
        this.submitting = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/dashboard']);
  }

  getError(field: string, error: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl?.hasError(error) && ctrl?.touched);
  }
}
