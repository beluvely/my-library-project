import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'acme-button',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <button
      mat-button
      [attr.mat-flat-button]="variant==='filled' ? '' : null"
      [attr.mat-raised-button]="variant==='raised' ? '' : null"
      [attr.mat-stroked-button]="variant==='outlined' ? '' : null"
      [color]="color"
      [disabled]="disabled">
      <ng-content />
    </button>
  `
})
export class AcmeButtonComponent {
  @Input() variant: 'filled'|'raised'|'outlined'|'text' = 'filled';
  @Input() color: 'primary'|'accent'|'warn' = 'primary';
  @Input() disabled = false;
}
