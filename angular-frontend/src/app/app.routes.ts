import { Routes } from '@angular/router';
 import { TasksPageComponent } from './modules/tasks-page-component/tasks-page-component';

export const routes: Routes = [
  {
    path: 'tasks',
    component: TasksPageComponent
  },
  {
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'full'
  }
];
