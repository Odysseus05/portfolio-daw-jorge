import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TaskFormComponent } from "./components/tasks-form-component/tasks-form-component";

interface Task {
  title: string;
  description: string;
  status: 'pendiente' | 'en-progreso' | 'completada';
  dueDate: string ;
}
@Component({
  selector: "app-tasks-page-component",
  standalone: true,
  imports: [CommonModule, TaskFormComponent],
  templateUrl: "./tasks-page-component.html",
})
export class TasksPageComponent implements OnInit {
  tasks: any[] = [
    { title: "Aprender Angular", status: "en progreso", dueDate: "2025-11-15" },
    { title: "Practicar con TypeScript", status: "pendiente", dueDate: "2025-11-20" },
    { title: "Estudiar Tailwind", status: "completada", dueDate: null },
    { title: "Preparar presentaciones", status: "pendiente", dueDate: "2025-12-05" },
    { title: "Revisar pull requests", status: "en progreso", dueDate: null },
  ];


  ngOnInit(): void {
    const savedTasks = localStorage.getItem('mis_tareas');
    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    }
  }


  private saveToLocalStorage(): void {
    localStorage.setItem('mis_tareas', JSON.stringify(this.tasks));
  }

  onTaskSubmitted(newTask: any): void {
    this.tasks.unshift({
      title: newTask.titulo,
      description: newTask.descripcion,
      status: newTask.estado,
      dueDate: newTask.fechaLimite
    });
    this.saveToLocalStorage();
  }


  deleteTask(taskToDelete: any): void {
    this.tasks = this.tasks.filter(t => t !== taskToDelete);
    this.saveToLocalStorage();
  }


  getCompletedCount(): number {
    return this.tasks.filter(t => t.status === 'completada').length;
  }
}
