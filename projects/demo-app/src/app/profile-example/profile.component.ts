import { Component } from '@angular/core';
import { AcmeButtonComponent } from '../../../../../projects/my-lib/src/lib/button/button';
import { AcmeFormFieldComponent } from '../../../../../projects/my-lib/src/lib/form-field/form-field';
import { AcmeNavigationRailComponent } from '../../../../../projects/my-lib/src/lib/navigation-rail/navigation-rail';
import { AcmeAppBarComponent } from '../../../../../projects/my-lib/src/lib/app-bar/app-bar';

@Component({
  selector: 'app-profile-example',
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
            <span class="url-text">www.url.com</span>
          </div>
          <div class="star-icon">⭐</div>
        </div>
        <div class="avatar">M</div>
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
                <!-- Basic filled field -->
                <acme-form-field 
                  labelText="First Name" 
                  placeholderText="Enter first name"
                  supportingText="Supporting text"
                  style="Filled">
                </acme-form-field>
                
                <!-- Filled field with leading icon -->
                <acme-form-field 
                  labelText="Last Name" 
                  placeholderText="Enter last name"
                  supportingText="Supporting text"
                  style="Filled"
                  leadingIcon="True">
                </acme-form-field>
                
                <!-- Filled field with trailing icon -->
                <acme-form-field 
                  labelText="Email" 
                  placeholderText="Enter email address"
                  supportingText="We'll never share your email"
                  type="email"
                  style="Filled"
                  trailingIcon="True">
                </acme-form-field>
                
                <!-- Error state field -->
                <acme-form-field 
                  labelText="Password" 
                  placeholderText="Enter password"
                  supportingText="Password must be at least 8 characters"
                  type="password"
                  style="Filled"
                  state="Error"
                  errorText="Password is too short"
                  trailingIcon="True">
                </acme-form-field>

                <!-- Disabled field -->
                <acme-form-field 
                  labelText="Account Type" 
                  inputText="Premium"
                  supportingText="Cannot be changed"
                  style="Filled"
                  state="Disabled">
                </acme-form-field>

                <!-- Field with both icons -->
                <acme-form-field 
                  labelText="Search" 
                  placeholderText="Search for something..."
                  supportingText="Use keywords to find what you need"
                  style="Filled"
                  leadingIcon="True"
                  trailingIcon="True">
                </acme-form-field>
              </div>

              <acme-button 
                variant="filled" 
                color="primary"
                class="submit-button">
                Save Profile
              </acme-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-layout {
      background: #fef7ff;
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
      background: #fef7ff;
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
    }

    .url-text {
      font-family: 'Roboto', sans-serif;
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      letter-spacing: 0.5px;
      color: #1d1b20;
      flex: 1;
    }

    .star-icon {
      width: 20px;
      height: 20px;
      font-size: 14px;
    }

    .avatar {
      background: #79747e;
      border-radius: 50%;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Roboto', sans-serif;
      font-size: 16px;
      color: #ffffff;
    }

    .more-icon {
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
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
      gap: 40px;
      align-items: flex-end;
      justify-content: flex-start;
      width: 371px;
    }

    .form-fields {
      display: flex;
      flex-direction: column;
      gap: 32px;
      align-items: flex-start;
      justify-content: flex-start;
      width: 100%;
      min-height: 400px;
    }

    .submit-button {
      align-self: flex-end;
      margin-top: 20px;
      min-width: 120px;
      min-height: 40px;
    }

    .submit-button button {
      background-color: #6750a4 !important;
      color: white !important;
    }

    /* Material Design border */
    .profile-layout::after {
      content: '';
      position: absolute;
      inset: -8px;
      border: 8px solid #cac4d0;
      border-radius: 26px;
      pointer-events: none;
    }
  `]
})
export class ProfileExampleComponent {}
