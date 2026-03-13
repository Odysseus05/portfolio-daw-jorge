import { Component, inject, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthStore } from '../../services/auth-store';
import { UserPreferencesService } from '../../services/user-preferences.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  public readonly authStore = inject(AuthStore);
  public readonly preferences = inject(UserPreferencesService);
  private router = inject(Router);

  isLoggedIn = this.authStore.isLoggedIn;
  isAdmin = this.authStore.isAdmin;
  isDarkMode = false;
  isHighContrast = false;
  showPreferences = false;

  ngOnInit(): void {
    this.checkInitialTheme();
    this.checkInitialContrast();
    effect(() => {
      const serverContrast = this.preferences.prefs().highContrast;
      if (serverContrast !== this.isHighContrast) {
        this.isHighContrast = !!serverContrast;
        localStorage.setItem('isHighContrast', String(this.isHighContrast));
        this.applyContrast();
      }
    });
  }

  checkInitialTheme(): void {
    const isDarkModeSaved = localStorage.getItem('isDarkMode') === 'true';
    this.isDarkMode = isDarkModeSaved;
    this.applyTheme();
  }

  checkInitialContrast(): void {
    const contrastSaved = localStorage.getItem('isHighContrast') === 'true';
    this.isHighContrast = contrastSaved;
    this.applyContrast();
    if (contrastSaved !== this.preferences.prefs().highContrast) {
      this.preferences.update({ highContrast: contrastSaved });
    }
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('isDarkMode', String(this.isDarkMode));
    this.applyTheme();
  }

  toggleContrast(): void {
    this.isHighContrast = !this.isHighContrast;
    localStorage.setItem('isHighContrast', String(this.isHighContrast));
    this.preferences.update({ highContrast: this.isHighContrast });
    this.applyContrast();
  }

  private applyTheme(): void {
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  private applyContrast(): void {
    if (this.isHighContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }

  togglePreferences(): void {
    this.showPreferences = !this.showPreferences;
  }

  updateDisplayName(value: string): void {
    this.preferences.update({ displayName: value });
  }

  updateAvatarUrl(value: string): void {
    this.preferences.update({ avatarUrl: value.trim() });
  }

  updateAvatarColor(value: string): void {
    this.preferences.update({ avatarColor: value });
  }

  getDisplayName(): string {
    return (
      this.preferences.prefs().displayName ||
      this.authStore.user()?.email ||
      'Usuario'
    );
  }

  getInitials(): string {
    const name = this.getDisplayName().trim();
    if (!name) {
      return 'U';
    }
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }
    return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
  }

  getAvatarSrc(): string | null {
    const url = this.preferences.prefs().avatarUrl?.trim();
    if (!url) {
      return null;
    }
    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/')) {
      return url;
    }
    return `/${url}`;
  }

  useLocalAvatar(): void {
    const cacheBust = Date.now();
    this.preferences.update({ avatarUrl: `/avatar-256.jpg?v=${cacheBust}` });
  }

  logout(): void {
    this.authStore.clearSession();
    this.router.navigateByUrl('/');
  }
}
