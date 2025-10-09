import { Component, Input, Output, EventEmitter, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'acme-fab',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, CommonModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <button 
      mat-button
      class="acme-fab"
      [class.size-default]="size === 'Default'"
      [class.size-medium]="size === 'Medium'"
      [class.size-large]="size === 'Large'"
      [class.style-primary]="style === 'Primary'"
      [class.style-secondary]="style === 'Secondary'"
      [class.style-tertiary]="style === 'Tertiary'"
      [class.style-primary-container]="style === 'Primary container'"
      [class.style-secondary-container]="style === 'Secondary container'"
      [class.style-tertiary-container]="style === 'Tertiary container'"
      [class.state-enabled]="state === 'Enabled'"
      [class.state-hovered]="state === 'Hovered'"
      [class.state-focused]="state === 'Focused'"
      [class.state-pressed]="state === 'Pressed'"
      (click)="onFabClick()"
      (mouseenter)="onMouseEnter()"
      (mouseleave)="onMouseLeave()">
      <mat-icon>{{ icon }}</mat-icon>
    </button>
  `,
  styles: [`
    /* Host component styling */
    :host {
      display: inline-block;
    }

    /* Base FAB styling */
    .acme-fab {
      border-radius: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      padding: 0 !important;
      min-width: unset !important;
    }

    /* Override Material button default styles */
    .acme-fab.mat-mdc-button {
      border-radius: 16px !important;
    }

    .acme-fab .mat-mdc-button-touch-target {
      display: none;
    }

    /* Size variants from Figma specifications */
    .acme-fab.size-default {
      width: 56px;
      height: 56px;
      padding: 16px;
    }

    .acme-fab.size-medium {
      width: 80px;
      height: 80px;
      padding: 26px;
    }

    .acme-fab.size-large {
      width: 96px;
      height: 96px;
      padding: 30px;
    }

    /* Icon sizing and centering - Override all Material defaults */
    .acme-fab mat-icon {
      width: 24px !important;
      height: 24px !important;
      font-size: 24px !important;
      line-height: 1 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      margin: 0 !important;
      padding: 0 !important;
      position: relative;
      z-index: 1;
    }

    /* Override Material icon default classes */
    .acme-fab .mat-icon {
      margin: 0 !important;
      padding: 0 !important;
      vertical-align: baseline !important;
    }

    .acme-fab .material-icons {
      margin: 0 !important;
      padding: 0 !important;
      vertical-align: baseline !important;
    }

    /* Primary Container Style */
    .acme-fab.style-primary-container {
      background-color: var(--m3-sys-light-primary-container);
      color: var(--m3-sys-light-on-primary-container);
    }

    .acme-fab.style-primary-container:hover {
      background-color: var(--m3-sys-light-primary-container);
      box-shadow: 0 2px 6px rgba(79, 55, 138, 0.15), 0 1px 3px rgba(79, 55, 138, 0.3) !important;
    }

    .acme-fab.style-primary-container:hover::before {
      content: '';
      position: absolute;
      inset: 0;
      background-color: var(--m3-state-layers-light-onPrimaryContainer-opacity-0-08);
      border-radius: inherit;
    }

    .acme-fab.style-primary-container:focus::before,
    .acme-fab.style-primary-container.state-focused::before {
      background-color: var(--m3-state-layers-light-onPrimaryContainer-opacity-0-10);
    }

    .acme-fab.style-primary-container:active::before,
    .acme-fab.style-primary-container.state-pressed::before {
      background-color: var(--m3-state-layers-light-onPrimaryContainer-opacity-0-08);
    }

    /* Secondary Container Style */
    .acme-fab.style-secondary-container {
      background-color: var(--m3-sys-light-secondary-container);
      color: var(--m3-sys-light-on-secondary-container);
    }

    .acme-fab.style-secondary-container:hover::before {
      content: '';
      position: absolute;
      inset: 0;
      background-color: var(--m3-state-layers-light-onSecondaryContainer-opacity-0-08);
      border-radius: inherit;
    }

    .acme-fab.style-secondary-container:focus::before,
    .acme-fab.style-secondary-container.state-focused::before {
      background-color: var(--m3-state-layers-light-onSecondaryContainer-opacity-0-10);
    }

    .acme-fab.style-secondary-container:active::before,
    .acme-fab.style-secondary-container.state-pressed::before {
      background-color: var(--m3-state-layers-light-onSecondaryContainer-opacity-0-08);
    }

    /* Tertiary Container Style */
    .acme-fab.style-tertiary-container {
      background-color: var(--m3-sys-light-tertiary-container);
      color: var(--m3-sys-light-on-tertiary-container);
    }

    .acme-fab.style-tertiary-container:hover::before {
      content: '';
      position: absolute;
      inset: 0;
      background-color: var(--m3-state-layers-light-onTertiaryContainer-opacity-0-08);
      border-radius: inherit;
    }

    /* Primary Style */
    .acme-fab.style-primary {
      background-color: var(--m3-sys-light-primary);
      color: var(--m3-sys-light-on-primary);
    }

    .acme-fab.style-primary:hover::before {
      content: '';
      position: absolute;
      inset: 0;
      background-color: var(--m3-state-layers-light-onPrimary-opacity-0-08);
      border-radius: inherit;
    }

    /* Secondary Style */
    .acme-fab.style-secondary {
      background-color: var(--m3-sys-light-secondary);
      color: var(--m3-sys-light-on-secondary);
    }

    .acme-fab.style-secondary:hover::before {
      content: '';
      position: absolute;
      inset: 0;
      background-color: var(--m3-state-layers-light-onSecondary-opacity-0-08);
      border-radius: inherit;
    }

    /* Tertiary Style */
    .acme-fab.style-tertiary {
      background-color: var(--m3-sys-light-tertiary);
      color: var(--m3-sys-light-on-tertiary);
    }

    .acme-fab.style-tertiary:hover::before {
      content: '';
      position: absolute;
      inset: 0;
      background-color: var(--m3-state-layers-light-onTertiary-opacity-0-08);
      border-radius: inherit;
    }

    /* Focus and active states */
    .acme-fab:focus {
      outline: none;
    }

    .acme-fab:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: 2px;
    }
  `]
})
export class AcmeFabComponent {
  @Input() icon: string = 'add';
  @Input() size: 'Default' | 'Medium' | 'Large' = 'Default';
  @Input() style: 'Primary container' | 'Secondary container' | 'Tertiary container' | 'Primary' | 'Secondary' | 'Tertiary' = 'Primary container';
  @Input() state: 'Enabled' | 'Hovered' | 'Focused' | 'Pressed' = 'Enabled';

  @Output() fabClick = new EventEmitter<void>();

  onFabClick() {
    this.fabClick.emit();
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