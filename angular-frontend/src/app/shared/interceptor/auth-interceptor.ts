import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthStore } from '@shared/services/auth-store';
import { ToastService } from '@shared/services/toast.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  const router = inject(Router);
  const authStore = inject(AuthStore);
  const toast = inject(ToastService);

  if (token && !req.headers.has('Authorization')) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req).pipe(
    catchError((err) => {
      if (err?.status === 401) {
        authStore.clearSession();
        toast.warning('Tu sesión ha expirado. Inicia sesión de nuevo.', 15000);
        router.navigateByUrl('/login');
      }
      return throwError(() => err);
    })
  );
};
