import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AcmeNavigationItemComponent } from '../navigation-item/navigation-item';
import { AcmeFabComponent } from '../fab/fab';

export interface NavigationItem {
  label: string;
  icon: string;
  iconSelected?: string;
  active?: boolean;
  badge?: 'None' | 'Small' | 'Large';
  badgeText?: string;
}

@Component({
  selector: 'acme-navigation-rail',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, CommonModule, AcmeNavigationItemComponent, AcmeFabComponent],
  template: `
    <div class="navigation-rail">
      <!-- Menu & FAB -->
      <div class="menu-fab-section">
        <button mat-icon-button class="menu-button">
          <mat-icon>menu</mat-icon>
        </button>
        <acme-fab 
          icon="add"
          size="Default"
          style="Primary container"
          (fabClick)="onFabClick()">
        </acme-fab>
      </div>

      <!-- Navigation Items -->
      <div class="nav-items">
        <acme-navigation-item
          *ngFor="let item of navigationItems; let i = index"
          [labelText]="item.label"
          [icon]="item.icon"
          [iconSelected]="item.iconSelected"
          [selected]="item.active || false"
          [badge]="item.badge || 'None'"
          [badgeText]="item.badgeText"
          [showLabel]="true"
          (itemClick)="onNavigationItemClick(item, i)">
        </acme-navigation-item>
      </div>
    </div>
  `,
  styles: [`
    .navigation-rail {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 72px;
      height: 100vh;
      background: #fef7ff;
      padding: 44px 0 56px;
      gap: 40px;
    }

    .menu-fab-section {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .menu-button {
      width: 56px;
      height: 56px;
    }



    .nav-items {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      width: 100%;
    }
  `]
})
export class AcmeNavigationRailComponent {
  @Input() navigationItems: NavigationItem[] = [
    { label: 'Profile', icon: 'person', iconSelected: 'person', active: true },
    { label: 'Account', icon: 'account_circle', iconSelected: 'account_circle', active: false },
    { label: 'Security', icon: 'security', iconSelected: 'security', active: false }
  ];

  onNavigationItemClick(item: NavigationItem, index: number) {
    // Update the active state
    this.navigationItems.forEach((navItem, i) => {
      navItem.active = i === index;
    });
  }

  onFabClick() {
    console.log('FAB button clicked');
    // Add any FAB functionality here
  }
}
