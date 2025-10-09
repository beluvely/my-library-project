import { Routes } from '@angular/router';
import { ProfileComponent } from './profile-test-1/profile.component';
import { ProfileExampleComponent } from './profile-example/profile.component';
import { ProfileComponent as NewProfileComponent } from './profile/profile.component';

export const routes: Routes = [
  { path: '', redirectTo: '/profile-example', pathMatch: 'full' },
  { path: 'profile-test-1', component: ProfileComponent },
  { path: 'profile-example', component: ProfileExampleComponent },
  { path: 'profile-new', component: NewProfileComponent }
];
