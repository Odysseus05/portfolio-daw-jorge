import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { BackToLandingButtonComponent } from '@shared/components/back-to-landing-button/back-to-landing-button';
import { PageTitleComponent } from '@shared/components/page-title/page-title';
import { TaskFormComponent } from './components/tasks-form-component/tasks-form-component';
import { TaskListComponent } from './components/task-list-component/task-list-component';
import { TaskFiltersComponent } from './components/task-filters-component/task-filters-component';
import { TaskApiService } from '@features/tasks/data/task-api.service';
import { TaskPayload, TaskFilters } from '@shared/interfaces/tasks';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [
    CommonModule,
    BackToLandingButtonComponent,
    PageTitleComponent,
    TaskFormComponent,
    TaskListComponent,
    TaskFiltersComponent
  ],
  templateUrl: './tasks-page-component.html',
  styleUrls: ['./tasks-page-component.css'],
})
export class TasksPageComponent {
  @ViewChild(TaskListComponent) list?: TaskListComponent;

  constructor(
    private readonly api: TaskApiService,
    private readonly toast: ToastService
  ) {}

  get totalTasks(): number {
    return (this.list as any)?.tasksSubject?.value?.length || 0;
  }

  get completedTasks(): number {
    const tasks = (this.list as any)?.tasksSubject?.value || [];
    return tasks.filter((t: any) => t.estado === 'completada').length;
  }

  onTaskSubmitted(payload: TaskPayload) {
    this.api.createTask(payload).subscribe({
      next: () => {
        this.list?.loadTasks();
        this.toast.success('Tarea creada correctamente');
        this.list?.loadTasks();
      },
      error: (err: any) => {

        this.toast.error('No se pudo guardar la tarea');
        console.error('Error al crear tarea:', err);
      }
    });
  }

  onFiltersApply(f: TaskFilters) {
    this.list?.loadTasks({
      q: f.q,
      estado: f.estado
    });
  }
}
