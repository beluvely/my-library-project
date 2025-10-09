import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'acme-navigation-item',
  standalone: true,
  imports: [MatIconModule, CommonModule],
  template: `
    <div 
      class="nav-item"
      [class.selected]="selected"
      [class.enabled]="state === 'Enabled'"
      [class.hovered]="state === 'Hovered'"
      [class.focused]="state === 'Focused'"
      [class.pressed]="state === 'Pressed'"
      [class.show-label]="showLabel"
      (click)="onItemClick()"
      (mouseenter)="onMouseEnter()"
      (mouseleave)="onMouseLeave()">
      
      <!-- Icon Container -->
      <div class="icon-container">
        <div class="state-layer">
          <mat-icon class="nav-icon">{{ selected ? iconSelected || icon : icon }}</mat-icon>
          
          <!-- Badge -->
          <div 
            *ngIf="badge !== 'None'"
            class="badge"
            [class.badge-small]="badge === 'Small'"
            [class.badge-large]="badge === 'Large'">
            <span *ngIf="badge === 'Large'" class="badge-text">{{ badgeText || '3' }}</span>
          </div>
        </div>
      </div>
      
      <!-- Label -->
      <span 
        *ngIf="showLabel" 
        class="nav-label">{{ labelText }}</span>
    </div>
  `,
  styles: [`
    .nav-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      user-select: none;
      width: 56px;
      min-height: 56px;
      padding: 6px 0;
    }

    .icon-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: 16px;
      overflow: hidden;
      position: relative;
    }

    .state-layer {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 32px;
      border-radius: 16px;
      position: relative;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .nav-icon {
      width: 24px;
      height: 24px;
      font-size: 24px;
      line-height: 1;
      color: var(--m3-sys-light-on-surface-variant);
      transition: color 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Selected state */
    .nav-item.selected .icon-container {
      background-color: var(--m3-sys-light-secondary-container);
    }

    .nav-item.selected .nav-icon {
      color: var(--m3-sys-light-on-secondary-container);
    }

    /* Interactive states for non-selected items */
    .nav-item:not(.selected).hovered .state-layer,
    .nav-item:not(.selected):hover .state-layer {
      background-color: var(--m3-state-layers-light-onSurface-opacity-0-08);
    }

    .nav-item:not(.selected).focused .state-layer,
    .nav-item:not(.selected):focus .state-layer {
      background-color: var(--m3-state-layers-light-onSurface-opacity-0-10);
    }

    .nav-item:not(.selected).pressed .state-layer,
    .nav-item:not(.selected):active .state-layer {
      background-color: var(--m3-state-layers-light-onSurface-opacity-0-10);
    }

    /* Interactive states for selected items */
    .nav-item.selected.hovered .state-layer,
    .nav-item.selected:hover .state-layer {
      background-color: var(--m3-state-layers-light-onSecondaryContainer-opacity-0-08);
    }

    .nav-item.selected.focused .state-layer,
    .nav-item.selected:focus .state-layer {
      background-color: var(--m3-state-layers-light-onSecondaryContainer-opacity-0-10);
    }

    .nav-item.selected.pressed .state-layer,
    .nav-item.selected:active .state-layer {
      background-color: var(--m3-state-layers-light-onSecondaryContainer-opacity-0-10);
    }

    /* Label styling */
    .nav-label {
      font-family: var(--m3-label-medium-font);
      font-size: var(--m3-label-medium-size);
      font-weight: var(--m3-label-medium-weight);
      line-height: var(--m3-label-medium-line-height);
      letter-spacing: var(--m3-label-medium-tracking);
      color: var(--m3-sys-light-on-surface-variant);
      text-align: center;
      margin-top: 4px;
      transition: color 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .nav-item.selected .nav-label {
      color: var(--m3-sys-light-secondary);
    }

    /* Badge styling */
    .badge {
      position: absolute;
      background-color: var(--m3-sys-light-error);
      border-radius: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .badge.badge-small {
      width: 6px;
      height: 6px;
      top: 4px;
      right: 12px;
    }

    .badge.badge-large {
      min-width: 16px;
      max-width: 34px;
      height: 16px;
      padding: 0 4px;
      top: 2px;
      right: 8px;
    }

    .badge-text {
      font-family: var(--m3-label-small-font);
      font-size: var(--m3-label-small-size);
      font-weight: var(--m3-label-small-weight);
      line-height: var(--m3-label-small-line-height);
      letter-spacing: var(--m3-label-small-tracking);
      color: var(--m3-sys-light-on-error);
      text-align: center;
    }

    /* When labels are hidden, make the nav-item circular */
    .nav-item:not(.show-label) {
      width: 56px;
      height: 56px;
      padding: 0;
    }

    .nav-item:not(.show-label) .icon-container {
      border-radius: 28px;
    }

    .nav-item:not(.show-label) .state-layer {
      width: 56px;
      height: 56px;
      border-radius: 28px;
    }

    .nav-item:not(.show-label) .badge.badge-small {
      top: 16px;
      right: 12px;
    }

    .nav-item:not(.show-label) .badge.badge-large {
      top: 14px;
      right: 8px;
    }
  `]
})
export class AcmeNavigationItemComponent {
  @Input() labelText: string = 'Label';
  @Input() icon: string = 'star';
  @Input() iconSelected?: string;
  @Input() state: 'Enabled' | 'Hovered' | 'Focused' | 'Pressed' = 'Enabled';
  @Input() badge: 'None' | 'Small' | 'Large' = 'None';
  @Input() badgeText?: string;
  @Input() selected: boolean = false;
  @Input() showLabel: boolean = true;

  @Output() itemClick = new EventEmitter<void>();

  onItemClick() {
    this.itemClick.emit();
  }

  onMouseEnter() {
    if (this.state === 'Enabled') {
      this.state = 'Hovered';
    }
  }

  onMouseLeave() {
    if (this.state === 'Hovered') {
      this.state = 'Enabled';
    }
  }
}