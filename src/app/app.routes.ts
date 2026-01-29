import { Routes } from '@angular/router';
import { RandomUser } from './random-user/random-user';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'random-user',
    pathMatch: 'full'
  },
  {
    path: 'random-user',
    component: RandomUser
  }
];
