import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthStore } from '@shared/services/auth-store';
import { AdminUser, AdminUsersApiService } from '@shared/services/admin-users.service';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-component.html',
  styleUrls: ['./dashboard-component.css']
})
export class AdminDashboardComponent {
  users: AdminUser[] = [];
  loadingUsers = false;
  usersError: string | null = null;
  showUsers = false;
  resettingId: number | null = null;

  constructor(
    public readonly store: AuthStore,
    private readonly adminUsersApi: AdminUsersApiService,
    private readonly toast: ToastService
  ) {}

  viewUsers(): void {
    this.showUsers = true;
    if (this.users.length) return;
    this.loadUsers();
  }

  loadUsers(): void {
    this.loadingUsers = true;
    this.usersError = null;
    this.adminUsersApi.getUsers().subscribe({
      next: (users) => {
        this.users = users;
      },
      error: (err) => {
        const msg = err?.error?.message || 'No se pudieron cargar los usuarios';
        this.usersError = msg;
        this.toast.error(msg);
      },
      complete: () => {
        this.loadingUsers = false;
      }
    });
  }

  resetPassword(id: number): void {
    if (this.resettingId === id) {
      return;
    }
    this.resettingId = id;
    this.adminUsersApi.resetPassword(id).subscribe({
      next: (res) => {
        this.toast.info(`Password temporal: ${res.passwordTemporal}`, 6000, [
          {
            label: 'Copiar',
            action: () => this.copyToClipboard(res.passwordTemporal)
          }
        ]);
      },
      error: () => {
        this.toast.error('No se pudo resetear la contraseña');
      },
      complete: () => {
        this.resettingId = null;
      }
    });
  }

  private copyToClipboard(value: string): void {
    if (!value) {
      this.toast.warning('No hay contraseña para copiar');
      return;
    }
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(value)
        .then(() => this.toast.success('Contraseña copiada'))
        .catch(() => this.toast.error('No se pudo copiar la contraseña'));
      return;
    }
    this.toast.warning('Tu navegador no permite copiar automáticamente');
  }
}
