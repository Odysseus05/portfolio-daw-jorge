import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, TaskFilters, TaskPayload } from '@shared/interfaces/tasks';

@Injectable({ providedIn: 'root' })
export class TaskApiService {
  private readonly http = inject(HttpClient);


  private readonly API = 'http://localhost:8000/api';


  private authOptions(extra?: { params?: HttpParams }) {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return { ...(extra ?? {}), headers };
  }

  getTasks(filters?: TaskFilters): Observable<Task[]> {
    let params = new HttpParams();

    if (filters?.q) params = params.set('q', filters.q);

    if (filters?.estado) {
      const estadoApi = filters.estado === 'en progreso' ? 'en_progreso' : filters.estado;
      params = params.set('estado', estadoApi);
    }


    return this.http.get<Task[]>(`${this.API}/tasks`, this.authOptions({ params }));
  }

  createTask(payload: TaskPayload): Observable<Task> {
    const body = {
      ...payload,

      estado: payload.estado === 'en progreso' ? 'en_progreso' : payload.estado,
    };
    return this.http.post<Task>(`${this.API}/tasks`, body, this.authOptions());
  }

  updateTask(id: number, payload: TaskPayload): Observable<Task> {
    const body = {
      ...payload,
      estado: payload.estado === 'en progreso' ? 'en_progreso' : payload.estado,
    };
    return this.http.put<Task>(`${this.API}/tasks/${id}`, body, this.authOptions());
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/tasks/${id}`, this.authOptions());
  }
}
