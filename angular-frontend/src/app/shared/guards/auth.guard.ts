import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../services/auth-store';
import { ToastService } from '../services/toast.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authStore = inject(AuthStore);
  const toastService = inject(ToastService);

  if (authStore.isLoggedIn()) {
    return true;
  }

  toastService.info('Inicia sesión para continuar');
  return router.createUrlTree(['/login']);
};
