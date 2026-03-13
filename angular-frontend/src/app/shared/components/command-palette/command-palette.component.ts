import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthStore } from '../../services/auth-store';

interface Command {
  label: string;
  action: () => void;
  icon: string;
}

@Component({
  selector: 'app-command-palette',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './command-palette.component.html',
  styleUrls: ['./command-palette.component.css']
})
export class CommandPaletteComponent {
  private router = inject(Router);
  private authStore = inject(AuthStore);

  isOpen = signal(false);
  searchTerm = signal('');

  allCommands = signal<Command[]>([]);
  filteredCommands = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.allCommands().filter(cmd => cmd.label.toLowerCase().includes(term));
  });

  constructor() {
    this.initializeCommands();
  }

  initializeCommands(): void {
    const commands: Command[] = [
      { label: 'Ir a Mis Tareas', action: () => this.navigate('/tasks'), icon: '📝' },
      { label: 'Cerrar Sesión', action: () => this.logout(), icon: '🚪' },
    ];

    if (this.authStore.isAdmin()) {
      commands.push({ label: 'Ir a Panel de Admin', action: () => this.navigate('/admin'), icon: '🛡️' });
    }
    this.allCommands.set(commands);
  }

  @HostListener('window:keydown.control.k', ['$event'])
  onOpen(event: KeyboardEvent): void {
    event.preventDefault();
    this.isOpen.set(!this.isOpen());
    if (this.isOpen()) {
      this.initializeCommands();
    }
  }

  @HostListener('window:keydown.escape', ['$event'])
  onClose(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
    }
  }

  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  execute(command: Command): void {
    command.action();
    this.isOpen.set(false);
  }

  private navigate(path: string): void {
    this.router.navigate([path]);
  }

  private logout(): void {
    this.authStore.clearSession();
    this.router.navigateByUrl('/login');
  }
}
