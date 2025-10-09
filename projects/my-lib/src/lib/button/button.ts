import { Component, Input, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'acme-button',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <button 
      class="acme-button acme-button-{{variant}}"
      [ngClass]="{
        'acme-text': variant === 'text',
        'acme-filled': variant === 'filled',
        'acme-raised': variant === 'raised',
        'acme-outlined': variant === 'outlined'
      }"
      [disabled]="disabled">
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    /* Base button styles - SSR-safe styling */
    .acme-button {
      font-family: 'Roboto', sans-serif;
      font-weight: 500;
      font-size: 16px;
      line-height: 24px;
      letter-spacing: 0.15px;
      border-radius: 16px;
      padding: 16px 24px;
      min-height: 56px;
      text-transform: none;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }

    /* Filled variant - Primary style */
    .acme-button.acme-filled,
    .acme-button-filled {
      background-color: #6750a4;
      color: #ffffff;
      box-shadow: none;
    }

    /* Text variant */
    .acme-button.acme-text,
    .acme-button-text {
      background-color: transparent;
      color: #6750a4;
      box-shadow: none;
    }

    /* Raised variant */
    .acme-button.acme-raised,
    .acme-button-raised {
      background-color: #6750a4;
      color: #ffffff;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    /* Outlined variant */
    .acme-button.acme-outlined,
    .acme-button-outlined {
      background-color: transparent;
      color: #6750a4;
      border: 1px solid #6750a4;
      box-shadow: none;
    }

    /* Hover states */
    .acme-button:hover {
      opacity: 0.9;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    .acme-button:focus {
      outline: 2px solid #6750a4;
      outline-offset: 2px;
    }

    .acme-button:active {
      transform: translateY(1px);
    }

    .acme-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `]
})
export class AcmeButtonComponent {
  @Input() variant: 'filled'|'raised'|'outlined'|'text' = 'filled';
  @Input() color: 'primary'|'accent'|'warn' = 'primary';
  @Input() disabled = false;
}
