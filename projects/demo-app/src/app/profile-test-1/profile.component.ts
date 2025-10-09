import { Component, ViewEncapsulation } from '@angular/core';
import { AcmeButtonComponent } from 'my-lib';
import { AcmeFormFieldComponent } from 'my-lib';
import { AcmeNavigationRailComponent } from 'my-lib';
import { AcmeAppBarComponent } from 'my-lib';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    AcmeButtonComponent,
    AcmeFormFieldComponent,
    AcmeNavigationRailComponent,
    AcmeAppBarComponent
  ],
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="examples-library-web" data-name="Examples/Library-Web">
      <!-- Chrome browser bar -->
      <div class="chrome-browser-bar">
        <div class="chrome-icons">
          <button class="chrome-nav-btn" aria-label="Back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="currentColor"/>
            </svg>
          </button>
          <button class="chrome-nav-btn" aria-label="Forward">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" fill="currentColor"/>
            </svg>
          </button>
          <button class="chrome-nav-btn" aria-label="Refresh">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" fill="currentColor"/>
            </svg>
          </button>
        </div>
        <div class="address-bar">
          <div class="url-section">
            <div class="lock-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" fill="currentColor"/>
              </svg>
            </div>
            <span class="url-text">www.url.com</span>
          </div>
          <div class="star-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z" fill="currentColor"/>
            </svg>
          </div>
        </div>
        <div class="avatar">M</div>
        <div class="more-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="currentColor"/>
          </svg>
        </div>
      </div>

      <!-- Main layout wrapper -->
      <div class="main-content-wrapper">
        <!-- Navigation Rail -->
        <acme-navigation-rail class="navigation-rail"></acme-navigation-rail>

        <!-- Content Area -->
        <div class="content-area">
          <!-- App Bar -->
          <acme-app-bar title="Profile" class="app-bar"></acme-app-bar>

          <!-- Form Content -->
          <div class="card-grid">
            <div class="form-content">
              <div class="form-fields">
                <!-- First Name -->
                <acme-form-field 
                  labelText="First Name" 
                  placeholderText="First Name"
                  style="Filled">
                </acme-form-field>
                
                <!-- Last Name -->
                <acme-form-field 
                  labelText="Last Name" 
                  placeholderText="Last Name"
                  style="Filled">
                </acme-form-field>
                
                <!-- Email -->
                <acme-form-field 
                  labelText="Email" 
                  placeholderText="Email"
                  type="email"
                  style="Filled">
                </acme-form-field>
                
                <!-- Password -->
                <acme-form-field 
                  labelText="Password" 
                  placeholderText="Password"
                  type="password"
                  style="Filled">
                </acme-form-field>
              </div>

              <!-- Submit Button -->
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
    /* Base layout container */
    .examples-library-web {
      background: #fef7ff;
      border: 8px solid #cac4d0;
      border-radius: 18px;
      width: 100%;
      height: 100vh;
      position: relative;
      overflow: hidden;
    }

    /* Chrome browser bar */
    .chrome-browser-bar {
      display: flex;
      gap: 16px;
      align-items: center;
      padding: 16px;
      background: #fef7ff;
      box-shadow: 0px 0.594px 0px 0px rgba(0,0,0,0.15);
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

    .chrome-nav-btn {
      width: 24px;
      height: 24px;
      border: none;
      background: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #1d1b20;
      border-radius: 4px;
    }

    .chrome-nav-btn:hover {
      background-color: rgba(0, 0, 0, 0.05);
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
      overflow: hidden;
    }

    .url-section {
      display: flex;
      gap: 8px;
      align-items: center;
      flex: 1;
      min-width: 0;
    }

    .lock-icon {
      width: 15.36px;
      height: 15.36px;
      color: #1d1b20;
      flex-shrink: 0;
    }

    .url-text {
      font-family: 'Roboto', sans-serif;
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      letter-spacing: 0.5px;
      color: #1d1b20;
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .star-icon {
      width: 20px;
      height: 20px;
      color: #1d1b20;
      flex-shrink: 0;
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
      font-weight: 400;
      color: #ffffff;
      flex-shrink: 0;
    }

    .more-icon {
      width: 24px;
      height: 24px;
      color: #1d1b20;
      flex-shrink: 0;
    }

    /* Main content layout */
    .main-content-wrapper {
      position: absolute;
      top: 92px;
      left: 0;
      right: 19px;
      bottom: -64px;
      display: flex;
    }

    .navigation-rail {
      width: 72px;
      flex-shrink: 0;
    }

    .content-area {
      background: #ffffff;
      border-radius: 28px;
      flex: 1;
      display: flex;
      flex-direction: column;
      margin-left: 0;
      overflow: hidden;
    }

    .app-bar {
      flex-shrink: 0;
    }

    /* Form content */
    .card-grid {
      padding: 32px 24px;
      display: flex;
      flex-wrap: wrap;
      gap: 24px;
      align-items: flex-start;
      justify-content: center;
      flex: 1;
    }

    .form-content {
      display: flex;
      flex-direction: column;
      gap: 40px;
      align-items: flex-end;
      width: 371px;
    }

    .form-fields {
      display: flex;
      flex-direction: column;
      gap: 24px;
      width: 100%;
      height: 100%;
    }

    .submit-button {
      align-self: flex-end;
    }

    /* Component overrides for proper styling */
    .navigation-rail {
      background: transparent !important;
    }

    .submit-button button {
      background-color: #6750a4 !important;
      color: #ffffff !important;
      border-radius: 20px !important;
      padding: 10px 24px !important;
      font-family: 'Roboto', sans-serif !important;
      font-size: 14px !important;
      font-weight: 500 !important;
      line-height: 20px !important;
      letter-spacing: 0.1px !important;
      min-height: 40px !important;
    }

    /* Form field styling to match Figma design */
    .form-fields acme-form-field {
      width: 100%;
    }
  `]
})
export class ProfileComponent {}