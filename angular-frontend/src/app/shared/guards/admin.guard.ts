import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../services/auth-store';
import { ToastService } from '../services/toast.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authStore = inject(AuthStore);
  const toastService = inject(ToastService);

  if (authStore.isLoggedIn() && authStore.isAdmin()) {
    return true;
  }

  if (authStore.isLoggedIn()) {
    toastService.error('No tienes permisos de administrador');
    return router.createUrlTree(['/tasks']);
  }

  toastService.info('Inicia sesión para continuar');
  return router.createUrlTree(['/login']);
};
