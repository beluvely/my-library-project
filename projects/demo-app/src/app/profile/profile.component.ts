import { Component } from '@angular/core';
import { AcmeButtonComponent } from '../../../../../projects/my-lib/src/lib/button/button';
import { AcmeFormFieldComponent } from '../../../../../projects/my-lib/src/lib/form-field/form-field';
import { AcmeNavigationRailComponent } from '../../../../../projects/my-lib/src/lib/navigation-rail/navigation-rail';
import { AcmeAppBarComponent } from '../../../../../projects/my-lib/src/lib/app-bar/app-bar';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    AcmeButtonComponent,
    AcmeFormFieldComponent,
    AcmeNavigationRailComponent,
    AcmeAppBarComponent
  ],
  template: `
    <div class="profile-layout">
      <!-- Chrome browser bar (decorative) -->
      <div class="chrome-bar">
        <div class="chrome-icons">
          <div class="chrome-icon">←</div>
          <div class="chrome-icon">→</div>
          <div class="chrome-icon">↻</div>
        </div>
        <div class="address-bar">
          <div class="url-section">
            <div class="lock-icon">🔒</div>
            <span class="url-text">www.figma-profile.com</span>
          </div>
          <div class="star-icon">⭐</div>
        </div>
        <div class="avatar">P</div>
        <div class="more-icon">⋮</div>
      </div>

      <!-- Main layout -->
      <div class="main-layout">
        <!-- Navigation Rail -->
        <acme-navigation-rail></acme-navigation-rail>

        <!-- Content Area -->
        <div class="content-area">
          <!-- App Bar -->
          <acme-app-bar title="Profile"></acme-app-bar>

          <!-- Form Content -->
          <div class="form-container">
            <div class="form-content">
              <div class="form-fields">
                <!-- First Name - filled style with trailing icon -->
                <acme-form-field 
                  labelText="First Name" 
                  placeholderText="First Name"
                  style="Filled"
                  trailingIcon="True">
                </acme-form-field>
                
                <!-- Last Name - filled style with trailing icon -->
                <acme-form-field 
                  labelText="Last Name" 
                  placeholderText="Last Name"
                  style="Filled"
                  trailingIcon="True">
                </acme-form-field>
                
                <!-- Email - filled style with trailing icon -->
                <acme-form-field 
                  labelText="Email" 
                  placeholderText="Email"
                  type="email"
                  style="Filled"
                  trailingIcon="True">
                </acme-form-field>
                
                <!-- Password - filled style with trailing icon -->
                <acme-form-field 
                  labelText="Password" 
                  placeholderText="Password"
                  type="password"
                  style="Filled"
                  trailingIcon="True">
                </acme-form-field>
              </div>

              <acme-button 
                variant="filled" 
                color="primary"
                class="submit-button">
                Label
              </acme-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-layout {
      background: var(--m3-sys-light-surface, #fef7ff);
      border-radius: 18px;
      width: 100%;
      height: 100vh;
      position: relative;
      overflow: hidden;
    }

    .chrome-bar {
      display: flex;
      gap: 16px;
      align-items: center;
      justify-content: flex-start;
      padding: 16px;
      background: var(--m3-sys-light-surface, #fef7ff);
      border-bottom: 0.594px solid rgba(0, 0, 0, 0.15);
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      z-index: 10;
    }

    .chrome-icons {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .chrome-icon {
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      color: var(--m3-sys-light-on-surface, #1d1b20);
      cursor: pointer;
    }

    .address-bar {
      flex: 1;
      background: #f3edf7;
      border-radius: 46.08px;
      padding: 6px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 32px;
    }

    .url-section {
      display: flex;
      gap: 8px;
      align-items: center;
      flex: 1;
    }

    .lock-icon {
      width: 15.36px;
      height: 15.36px;
      font-size: 12px;
      color: var(--m3-sys-light-primary, #6750a4);
    }

    .url-text {
      font-family: var(--m3-body-large-font, 'Roboto', sans-serif);
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      letter-spacing: 0.5px;
      color: var(--m3-sys-light-on-surface, #1d1b20);
      flex: 1;
    }

    .star-icon {
      width: 20px;
      height: 20px;
      font-size: 14px;
      color: var(--m3-sys-light-on-surface-variant, #49454f);
    }

    .avatar {
      background: var(--m3-sys-light-primary, #6750a4);
      border-radius: 50%;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--m3-body-large-font, 'Roboto', sans-serif);
      font-size: 16px;
      color: var(--m3-sys-light-on-primary, #ffffff);
      font-weight: 500;
    }

    .more-icon {
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      color: var(--m3-sys-light-on-surface, #1d1b20);
      cursor: pointer;
    }

    .main-layout {
      display: flex;
      margin-top: 68px;
      height: calc(100vh - 68px);
    }

    .content-area {
      background: #ffffff;
      border-radius: 28px;
      margin: 24px 19px -64px 0;
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 0;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
    }

    .form-container {
      display: flex;
      flex-wrap: wrap;
      gap: 24px;
      align-items: flex-start;
      justify-content: center;
      padding: 32px 24px;
      flex: 1;
    }

    .form-content {
      display: flex;
      flex-direction: column;
      gap: 32px;
      align-items: flex-end;
      justify-content: flex-start;
      width: 100%;
      max-width: 371px;
    }

    .form-fields {
      display: flex;
      flex-direction: column;
      gap: 16px;
      align-items: flex-start;
      justify-content: flex-start;
      width: 100%;
      min-height: 320px;
    }

    .submit-button {
      align-self: flex-end;
      margin-top: 20px;
      min-width: 140px;
      min-height: 40px;
    }

    .submit-button button {
      background-color: var(--m3-sys-light-primary, #6750a4) !important;
      color: var(--m3-sys-light-on-primary, #ffffff) !important;
      font-weight: 500 !important;
      border-radius: 20px !important;
      padding: 10px 24px !important;
      font-family: var(--m3-body-large-font, 'Roboto', sans-serif) !important;
    }

    .submit-button button:hover {
      box-shadow: 0 2px 8px rgba(103, 80, 164, 0.3) !important;
    }

    /* Material Design 3 border effect */
    .profile-layout::after {
      content: '';
      position: absolute;
      inset: -8px;
      border: 8px solid var(--m3-sys-light-outline-variant, #cac4d0);
      border-radius: 26px;
      pointer-events: none;
    }

    /* Responsive design */
    @media (max-width: 768px) {
      .form-content {
        max-width: 100%;
        padding: 0 16px;
      }
      
      .chrome-bar {
        padding: 12px;
      }
      
      .address-bar {
        min-width: 200px;
      }
    }
  `]
})
export class ProfileComponent {}