import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'acme-app-bar',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatToolbarModule, CommonModule],
  template: `
    <div class="app-bar">
      <div class="leading-trailing-icons">
        <div class="leading-icon">
          <button mat-icon-button>
            <mat-icon>{{ leadingIcon }}</mat-icon>
          </button>
        </div>
        <div class="trailing-elements">
          <button mat-icon-button *ngIf="trailingIcon">
            <mat-icon>{{ trailingIcon }}</mat-icon>
          </button>
        </div>
      </div>
      <div class="text-content">
        <h1 class="title">{{ title }}</h1>
      </div>
    </div>
  `,
  styles: [`
    .app-bar {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding-bottom: 12px;
      width: 814px;
    }

    .leading-trailing-icons {
      display: flex;
      height: 56px;
      align-items: flex-start;
      justify-content: space-between;
      padding: 8px 8px 0;
      width: 100%;
    }

    .leading-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
    }

    .leading-icon button {
      width: 40px;
      height: 40px;
      border-radius: 100px;
    }

    .trailing-elements {
      display: flex;
      align-items: center;
      justify-content: flex-start;
    }

    .trailing-elements button {
      width: 40px;
      height: 40px;
      border-radius: 100px;
    }

    .text-content {
      display: flex;
      flex-direction: column;
      gap: 4px;
      align-items: flex-start;
      justify-content: center;
      padding: 0 24px;
      width: 100%;
    }

    .title {
      font-family: 'Roboto', sans-serif;
      font-size: 28px;
      font-weight: 500;
      line-height: 36px;
      margin: 0;
      color: #1d1b20;
      width: 100%;
    }
  `]
})
export class AcmeAppBarComponent {
  @Input() title: string = '';
  @Input() leadingIcon: string = 'arrow_back';
  @Input() trailingIcon: string = 'more_vert';
}
