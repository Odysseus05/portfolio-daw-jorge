export interface Task {
  id: number;
  titulo: string;
  descripcion?: string;
  estado: 'pendiente' | 'en progreso' | 'completada';
  fechaLimite?: string;
}

export interface TaskFilters {
  q?: string;
  estado?: 'pendiente' | 'en progreso' | 'completada';
  fechaDesde?: string;
  fechaHasta?: string;
}

export interface TaskPayload {
  titulo: string;
  descripcion?: string;
  estado: 'pendiente' | 'en progreso' | 'completada';
  fechaLimite?: string;
}
