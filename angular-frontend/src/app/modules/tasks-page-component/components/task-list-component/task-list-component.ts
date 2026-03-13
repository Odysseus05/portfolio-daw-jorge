import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, of } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { TaskApiService } from '@features/tasks/data/task-api.service';
import { Task, TaskFilters, TaskPayload } from '@shared/interfaces/tasks';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list-component.html',
  styleUrls: ['./task-list-component.css'],
})
export class TaskListComponent implements OnInit {

  private readonly api = inject(TaskApiService);
  private readonly toast = inject(ToastService);

  loading$ = new BehaviorSubject<boolean>(false);
  error$ = new BehaviorSubject<string | null>(null);
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();


  get tasks(): Task[] {
    return this.tasksSubject.getValue();
  }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(filters?: TaskFilters): void {
    this.loading$.next(true);
    this.error$.next(null);
    this.api
      .getTasks(filters)
      .pipe(
        finalize(() => this.loading$.next(false)),
        catchError((err) => {
          const msg = err?.error?.message || 'Error al cargar tareas';
          this.error$.next(msg);
          this.tasksSubject.next([]);
          return of([]);
        })
      )
      .subscribe((tasks) => this.tasksSubject.next(tasks));
  }

  getCompletedCount(): number {
    return this.tasks.filter(t => t.estado === 'completada').length;
  }

  getInProgressCount(): number {
    return this.tasks.filter(t => t.estado === 'en progreso').length;
  }

  getPendingCount(): number {
    return this.tasks.filter(t => t.estado === 'pendiente').length;
  }

  getCompletionPercentage(): number {
    if (this.tasks.length === 0) return 0;
    return Math.round((this.getCompletedCount() / this.tasks.length) * 100);
  }

  deleteTask(task: Task): void {
    const originalTasks = [...this.tasksSubject.value];
    this.tasksSubject.next(this.tasks.filter(t => t.id !== task.id));
    this.toast.success('Tarea eliminada correctamente', 5000, [
      {
        label: 'Deshacer',
        action: () => {
          this.tasksSubject.next(originalTasks);
        }
      }
    ]);
  }

  toggleStatus(task: Task): void {
    const newStatus = task.estado === 'completada' ? 'pendiente' : 'completada';
    const payload: TaskPayload = {
      titulo: task.titulo,
      descripcion: task.descripcion,
      estado: newStatus as 'pendiente' | 'en progreso' | 'completada',
      fechaLimite: task.fechaLimite
    };
    this.api.updateTask(task.id, payload).subscribe({
      next: () => {
        this.toast.success(`Tarea marcada como ${newStatus}`);
        this.loadTasks();
      },
      error: (err: any) => {
        this.toast.error('No se pudo actualizar la tarea');
        console.error('Error al actualizar tarea:', err);
      }
    });
  }
}
