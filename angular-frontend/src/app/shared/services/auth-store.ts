import { Injectable, computed, signal, inject, ApplicationRef } from '@angular/core';
import { AuthenticatedUser, AuthCredentials } from '../interfaces/auth';
import { AuthService } from './auth';
import { UserPreferencesService } from './user-preferences.service';
import { tap } from 'rxjs/operators';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly authApi = inject(AuthService);
  private readonly preferences = inject(UserPreferencesService);
  private readonly appRef = inject(ApplicationRef);
  private readonly storageKey = 'token';

  private readonly _token = signal<string | null>(null);
  readonly token = this._token.asReadonly();
  readonly user = signal<AuthenticatedUser | null>(null);

  readonly isLoggedIn = computed(() => !!this.token());
  readonly isAdmin = computed(() => this.user()?.roles?.includes('ROLE_ADMIN') ?? false);

  constructor() {
    const fromStorage = localStorage.getItem(this.storageKey);
    if (fromStorage) {
      this._token.set(fromStorage);
    }
  }

  async login(credentials: AuthCredentials): Promise<void> {
    const response = await firstValueFrom(this.authApi.login(credentials));
    if (response && response.token) {
      this.setSession(response.token);

      await firstValueFrom(this.loadMe());
      await this.appRef.tick();
    }
  }

  setSession(token: string): void {
    this._token.set(token);
    localStorage.setItem(this.storageKey, token);
  }

  setUser(user: AuthenticatedUser | null): void {
    this.user.set(user);
    this.preferences.hydrateFromUser(user);
  }

  clearSession(): void {
    this._token.set(null);
    this.user.set(null);
    localStorage.removeItem(this.storageKey);
    this.appRef.tick();
  }

  loadMe() {
    return this.authApi.getMe().pipe(
      tap((u) => this.setUser(u))
    );
  }
}
