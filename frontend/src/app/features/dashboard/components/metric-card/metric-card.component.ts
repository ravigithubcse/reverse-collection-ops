import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-metric-card',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './metric-card.component.html',
  styleUrls: ['./metric-card.component.scss']
})
export class MetricCardComponent {
  @Input() title = '';
  @Input() value: number = 0;
  @Input() icon = 'info';
  @Input() color = '#6366f1';
  @Input() bgColor = '#ede9fe';
  @Input() isDecimal = false;

  get displayValue(): string {
    return this.isDecimal ? this.value.toFixed(1) : String(this.value);
  }
}
