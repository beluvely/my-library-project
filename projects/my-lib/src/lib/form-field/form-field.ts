import { Component, Input, ViewEncapsulation } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'acme-form-field',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, CommonModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <mat-form-field 
      [appearance]="getAppearance()" 
      class="acme-text-field"
      [class.has-leading-icon]="leadingIcon"
      [class.has-trailing-icon]="trailingIcon"
      [class.error-state]="state === 'Error'"
      [class.disabled-state]="state === 'Disabled' || disabled"
      [style.--mat-form-field-filled-container-color]="getFieldStyle() === 'Filled' ? 'var(--m3-sys-light-surface-container-highest)' : null">
      
      <!-- For filled fields, use label as placeholder when empty, otherwise show as floated label -->
      <mat-label *ngIf="getFieldStyle() === 'Outlined' || hasContent()">{{ labelText || label }}</mat-label>
      
      <mat-icon matPrefix *ngIf="leadingIcon === 'True'">search</mat-icon>
      
      <input 
        matInput 
        [placeholder]="getPlaceholderText()" 
        [type]="type"
        [value]="inputText || value"
        [disabled]="state === 'Disabled' || disabled"
        [class.error]="state === 'Error'"
        (input)="onInputChange($event)"
        (focus)="onFocusChange(true)"
        (blur)="onFocusChange(false)">
      
      <mat-icon matSuffix *ngIf="trailingIcon === 'True'">visibility</mat-icon>
      
      <mat-hint *ngIf="showSupportingText && (supportingText || hint)">
        {{ supportingText || hint }}
      </mat-hint>
      
      <mat-error *ngIf="state === 'Error'">
        {{ errorText || 'Error message' }}
      </mat-error>
    </mat-form-field>
  `,
  styles: [`
    :host {
      display: block !important;
      width: 100% !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
      font-family: 'Roboto', sans-serif;
    }

    /* Global selector for the component - works with ViewEncapsulation.None */
    acme-form-field {
      display: block !important;
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
      flex: 1 1 auto !important;
    }

    /* Alternative selector in case the component has attributes */
    acme-form-field[_ngcontent-ng-c3830330931] {
      display: block !important;
      width: 100% !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
    }
    
    .acme-text-field {
      width: 100%;
      min-width: 0;
      height: 56px;
      box-sizing: border-box;
      font-family: 'Roboto', sans-serif;
    }

    /* Apply 56px height to the input area specifically */
    .acme-text-field .mat-mdc-text-field-wrapper,
    .acme-text-field .mdc-text-field,
    .acme-text-field .mdc-text-field--filled,
    .acme-text-field .mdc-text-field--outlined {
      height: 56px;
      box-sizing: border-box;
    }

    /* For filled fields, ensure the input area is 56px while allowing space for supporting text */
    .acme-text-field.mat-mdc-form-field-appearance-fill .mat-mdc-text-field-wrapper,
    .acme-text-field.mat-mdc-form-field-appearance-fill .mdc-text-field--filled {
      height: 56px;
      min-height: 56px;
    }

    /* Allow the overall form field to be taller to accommodate supporting text */
    .acme-text-field.mat-mdc-form-field {
      min-height: 56px;
      height: auto;
    }

    .acme-text-field .mat-mdc-input-element {
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
      height: 56px;
      line-height: 56px;
      padding-top: 0;
      padding-bottom: 0;
    }

    /* Specific styling for filled input elements to ensure proper vertical centering */
    .acme-text-field.mat-mdc-form-field-appearance-fill .mat-mdc-input-element {
      height: 56px;
      line-height: normal;
      padding: 16px 16px 8px 16px; /* Top padding for floating label, bottom for baseline */
    }

    /* Ensure the wrapper inside mat-form-field respects height */
    .acme-text-field .mat-mdc-form-field-wrapper {
      height: 100%;
    }

    /* Ensure flex behavior works properly */
    .acme-text-field {
      flex: 1 1 auto;
      max-width: 100%;
    }

    /* Container queries support for modern browsers */
    @container (min-width: 300px) {
      .acme-text-field {
        min-width: 280px;
      }
    }

    /* Responsive breakpoints */
    @media (max-width: 768px) {
      .acme-text-field {
        min-width: 0;
        width: 100%;
      }
    }

    /* Direct override for filled background - ViewEncapsulation.None allows this to work */
    .acme-text-field.mat-mdc-form-field-appearance-fill .mdc-text-field--filled {
      background-color: var(--m3-sys-light-surface-container-highest) !important;
      border-radius: 4px 4px 0 0 !important;
    }

    /* Debug: Ensure filled appearance is detected */
    .acme-text-field.mat-mdc-form-field-appearance-fill {
      position: relative;
    }
    
    .acme-text-field.mat-mdc-form-field-appearance-fill::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: var(--m3-sys-light-surface-container-highest);
      border-radius: 4px 4px 0 0;
      z-index: -1;
    }

    .acme-text-field .mat-mdc-form-field-label {
      font-family: var(--m3-body-large-font);
      font-size: var(--m3-body-large-size);
      font-weight: var(--m3-body-large-weight);
      line-height: var(--m3-body-large-line-height);
      letter-spacing: var(--m3-body-large-tracking);
      color: var(--m3-sys-light-on-surface-variant);
    }

    .acme-text-field .mat-mdc-input-element {
      font-family: var(--m3-body-large-font);
      font-size: var(--m3-body-large-size);
      font-weight: var(--m3-body-large-weight);
      line-height: var(--m3-body-large-line-height);
      letter-spacing: var(--m3-body-large-tracking);
      color: var(--m3-sys-light-on-surface);
    }

    .acme-text-field .mat-mdc-input-element::placeholder {
      font-family: var(--m3-body-large-font);
      font-size: var(--m3-body-large-size);
      font-weight: var(--m3-body-large-weight);
      line-height: var(--m3-body-large-line-height);
      letter-spacing: var(--m3-body-large-tracking);
      color: var(--m3-sys-light-on-surface-variant);
    }

    .acme-text-field .mat-mdc-form-field-hint,
    .acme-text-field .mat-mdc-form-field-error {
      font-family: var(--m3-body-small-font);
      font-size: var(--m3-body-small-size);
      font-weight: var(--m3-body-small-weight);
      line-height: var(--m3-body-small-line-height);
      letter-spacing: var(--m3-body-small-tracking);
    }

    .acme-text-field .mat-mdc-form-field-hint {
      color: var(--m3-sys-light-on-surface-variant);
    }

    .acme-text-field .mat-mdc-form-field-error {
      color: var(--m3-sys-light-error);
    }

    /* Outline style specific */
    .acme-text-field.mat-mdc-form-field-appearance-outline .mat-mdc-notched-outline-notch {
      border-color: var(--m3-sys-light-outline);
    }

    .acme-text-field.mat-mdc-form-field-appearance-outline:hover .mat-mdc-notched-outline-notch {
      border-color: var(--m3-sys-light-on-surface);
    }

    .acme-text-field.mat-mdc-form-field-appearance-outline.mat-focused .mat-mdc-notched-outline-notch {
      border-color: var(--m3-sys-light-primary);
      border-width: 2px;
    }

    .acme-text-field.error-state .mat-mdc-notched-outline-notch {
      border-color: var(--m3-sys-light-error) !important;
    }

    .acme-text-field.disabled-state {
      opacity: 0.38;
    }

    .acme-text-field.disabled-state .mat-mdc-notched-outline-notch {
      border-color: var(--m3-state-layers-light-onSurface-opacity-0-08);
    }

    /* Fill style specific - Override Angular Material's CSS custom properties */
    .acme-text-field.mat-mdc-form-field-appearance-fill {
      /* Angular Material's CSS custom properties (the ones actually used) */
      --mat-form-field-filled-container-color: var(--m3-sys-light-surface-container-highest);
      --mat-form-field-filled-container-hover-color: var(--m3-state-layers-light-onSurface-opacity-0-08);
      --mat-form-field-filled-container-focus-color: var(--m3-state-layers-light-onSurface-opacity-0-08);
      
      /* MDC CSS custom properties (backup) */
      --mdc-filled-text-field-container-color: var(--m3-sys-light-surface-container-highest);
      --mdc-filled-text-field-hover-state-layer-color: var(--m3-state-layers-light-onSurface-opacity-0-08);
      --mdc-filled-text-field-focus-state-layer-color: var(--m3-state-layers-light-onSurface-opacity-0-08);
      
      /* Additional Material Design overrides */
      --mdc-filled-text-field-container-shape: 4px 4px 0 0;
      --mdc-filled-text-field-label-text-color: var(--m3-sys-light-on-surface-variant);
      --mdc-filled-text-field-input-text-color: var(--m3-sys-light-on-surface);
      --mdc-filled-text-field-supporting-text-color: var(--m3-sys-light-on-surface-variant);
    }

    /* Direct override for the text field wrapper - target actual DOM structure */
    .acme-text-field.mat-mdc-form-field-appearance-fill .mat-mdc-text-field-wrapper.mdc-text-field.mdc-text-field--filled,
    .acme-text-field.mat-mdc-form-field-appearance-fill .mat-mdc-text-field-wrapper {
      height: 56px !important;
      min-height: 56px !important;
      background-color: var(--m3-sys-light-surface-container-highest) !important;
      border-radius: 4px 4px 0 0 !important;
    }

    /* Target the inner mdc-text-field directly */
    .acme-text-field.mat-mdc-form-field-appearance-fill .mdc-text-field--filled {
      height: 56px !important;
      min-height: 56px !important;
      background-color: var(--m3-sys-light-surface-container-highest) !important;
      border-radius: 4px 4px 0 0 !important;
    }

    /* Ensure the filled text field maintains proper structure */
    .acme-text-field.mat-mdc-form-field-appearance-fill .mdc-text-field--filled .mdc-text-field__input {
      height: 56px;
      padding: 16px 16px 8px 16px;
      align-self: flex-end;
    }

    /* Hover state */
    .acme-text-field.mat-mdc-form-field-appearance-fill:not(.mat-focused):hover .mat-mdc-text-field-wrapper,
    .acme-text-field.mat-mdc-form-field-appearance-fill:not(.mat-focused):hover .mdc-text-field--filled {
      background-color: var(--m3-state-layers-light-onSurface-opacity-0-08) !important;
    }

    /* Focus state */
    .acme-text-field.mat-mdc-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper,
    .acme-text-field.mat-mdc-form-field-appearance-fill.mat-focused .mdc-text-field--filled {
      background-color: var(--m3-state-layers-light-onSurface-opacity-0-08) !important;
    }

    .acme-text-field.mat-mdc-form-field-appearance-fill:hover .mat-mdc-text-field-wrapper {
      background-color: var(--m3-state-layers-light-onSurface-opacity-0-08) !important;
    }

    .acme-text-field.mat-mdc-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
      background-color: var(--m3-state-layers-light-onSurface-opacity-0-08) !important;
    }

    /* Fill style underline colors */
    .acme-text-field.mat-mdc-form-field-appearance-fill {
      --mdc-filled-text-field-active-indicator-color: var(--m3-sys-light-outline);
      --mdc-filled-text-field-focus-active-indicator-color: var(--m3-sys-light-primary);
      --mdc-filled-text-field-error-active-indicator-color: var(--m3-sys-light-error);
    }

    .acme-text-field.mat-mdc-form-field-appearance-fill .mat-mdc-line-ripple::before {
      border-bottom-color: var(--m3-sys-light-outline) !important;
    }

    .acme-text-field.mat-mdc-form-field-appearance-fill.mat-focused .mat-mdc-line-ripple::after {
      border-bottom-color: var(--m3-sys-light-primary) !important;
    }

    .acme-text-field.error-state.mat-mdc-form-field-appearance-fill .mat-mdc-line-ripple::before,
    .acme-text-field.error-state.mat-mdc-form-field-appearance-fill .mat-mdc-line-ripple::after {
      border-bottom-color: var(--m3-sys-light-error) !important;
    }

    /* Icon styling */
    .acme-text-field .mat-mdc-form-field-icon-prefix,
    .acme-text-field .mat-mdc-form-field-icon-suffix {
      color: var(--m3-sys-light-on-surface-variant);
    }

    .acme-text-field.disabled-state .mat-mdc-form-field-icon-prefix,
    .acme-text-field.disabled-state .mat-mdc-form-field-icon-suffix {
      opacity: 0.38;
    }
  `]
})
export class AcmeFormFieldComponent {
  // Original inputs for backward compatibility
  @Input() label: string = '';
  @Input() placeholder: string = 'Enter text';
  @Input() hint: string = 'Supporting text';
  @Input() type: string = 'text';
  @Input() value: string = '';
  @Input() disabled: boolean = false;

  // New Figma-aligned inputs
  @Input() showSupportingText: boolean = true;
  @Input() labelText: string = 'Label';
  @Input() placeholderText: string = 'Placeholder';
  @Input() inputText: string = '';
  @Input() supportingText: string = 'Supporting text';
  @Input() fieldStyle: 'Filled' | 'Outlined' = 'Filled';
  @Input() style: 'Filled' | 'Outlined' = 'Filled'; // Keep for backward compatibility
  @Input() state: 'Enabled' | 'Hovered' | 'Focused' | 'Error' | 'Disabled' = 'Enabled';
  @Input() leadingIcon: 'False' | 'True' = 'False';
  @Input() trailingIcon: 'True' | 'False' = 'False';
  @Input() errorText: string = '';

  // Internal state
  private currentValue: string = '';
  private isFocused: boolean = false;

  getAppearance(): 'fill' | 'outline' {
    const styleToUse = this.getFieldStyle();
    // console.log('Form field style:', styleToUse, 'Appearance:', styleToUse === 'Filled' ? 'fill' : 'outline');
    return styleToUse === 'Filled' ? 'fill' : 'outline';
  }

  getFieldStyle(): 'Filled' | 'Outlined' {
    return this.fieldStyle || this.style;
  }

  hasContent(): boolean {
    return !!(this.currentValue || this.inputText || this.value);
  }

  getPlaceholderText(): string {
    const fieldStyle = this.getFieldStyle();
    
    if (fieldStyle === 'Filled') {
      // For filled fields:
      // - Show label as placeholder when empty and not focused
      // - Show actual placeholder when focused or has content
      if (!this.hasContent() && !this.isFocused) {
        return this.labelText || this.label;
      } else {
        return this.placeholderText || this.placeholder;
      }
    } else {
      // For outlined fields, always show the placeholder
      return this.placeholderText || this.placeholder;
    }
  }

  onInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.currentValue = target.value;
  }

  onFocusChange(focused: boolean): void {
    this.isFocused = focused;
  }
}
