import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { Booking, BookingStatus } from '../../../../core/models/booking.model';

@Component({
  selector: 'app-status-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule,
    MatButtonModule, MatFormFieldModule, MatSelectModule, MatIconModule
  ],
  templateUrl: './status-dialog.component.html',
  styleUrls: ['./status-dialog.component.scss']
})
export class StatusDialogComponent implements OnInit {
  form: FormGroup;
  statusOptions: { value: BookingStatus; label: string; color: string; icon: string }[] = [];

  private readonly allOptions = [
    { value: BookingStatus.PENDING,   label: 'Pending',   color: '#f59e0b', icon: 'pending_actions' },
    { value: BookingStatus.ASSIGNED,  label: 'Assigned',  color: '#3b82f6', icon: 'assignment_ind' },
    { value: BookingStatus.COLLECTED, label: 'Mark as Collected', color: '#22c55e', icon: 'check_circle' },
    { value: BookingStatus.CANCELLED, label: 'Cancel Booking',    color: '#ef4444', icon: 'cancel' }
  ];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { booking: Booking },
    private dialogRef: MatDialogRef<StatusDialogComponent>,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      status: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    // Build options in ngOnInit — data is fully injected by this point
    this.statusOptions = this.allOptions.filter(o => o.value !== this.data.booking.status);
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.dialogRef.close(this.form.value.status);
  }

  cancel(): void { this.dialogRef.close(null); }
}
