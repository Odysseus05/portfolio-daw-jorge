import { Component, OnInit, inject, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastContainerComponent } from './shared/components/toast-container/toast-container';
import { AuthStore } from './shared/services/auth-store';
import { HeaderComponent } from './shared/components/header/header.component';
import { CommandPaletteComponent } from './shared/components/command-palette/command-palette.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastContainerComponent, CommonModule, HeaderComponent, CommandPaletteComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private authStore = inject(AuthStore);
  isLoggedIn = this.authStore.isLoggedIn;

  constructor() {
    effect(() => {
      console.log('--- ESTADO DEL STORE ---');
      console.log('¿Logueado?:', this.isLoggedIn());
      console.log('Usuario actual:', this.authStore.user());
    });
  }

  ngOnInit() {
    if (this.authStore.token() && !this.authStore.user()) {
      this.authStore.loadMe().subscribe({
        next: (data) => console.log('✅ Usuario cargado:', data),
        error: (err) => {
          console.error('❌ Error al cargar el usuario:', err);
          this.authStore.clearSession();
        }
      });
    }
  }
}
