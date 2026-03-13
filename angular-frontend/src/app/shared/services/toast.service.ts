import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastAction {
  label: string;
  action: () => void;
}

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
  timeout?: number;
  actions?: ToastAction[];
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private subject = new Subject<Toast>();
  toasts$: Observable<Toast> = this.subject.asObservable();

  success(message: string, timeout = 3000, actions?: ToastAction[]): void {
    this.emit('success', message, timeout, actions);
  }

  error(message: string, timeout = 4000, actions?: ToastAction[]): void {
    this.emit('error', message, timeout, actions);
  }

  info(message: string, timeout = 3000, actions?: ToastAction[]): void {
    this.emit('info', message, timeout, actions);
  }

  warning(message: string, timeout = 3000, actions?: ToastAction[]): void {
    this.emit('warning', message, timeout, actions);
  }

  private emit(type: ToastType, message: string, timeout: number, actions?: ToastAction[]): void {
    this.subject.next({ id: Date.now(), type, message, timeout, actions });
  }
}
