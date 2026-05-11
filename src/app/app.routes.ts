import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'board', pathMatch: 'full' },
  { path: 'board', loadComponent: () => import('./board-view/board-view.component').then(m => m.BoardViewComponent) },
  { path: 'users', loadComponent: () => import('./user-crud/user-crud.component').then(m => m.UserCrudComponent) }
];
