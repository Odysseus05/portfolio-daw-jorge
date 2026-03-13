import { Injectable, signal } from '@angular/core';
import { AuthService } from './auth';
import { AuthenticatedUser } from '../interfaces/auth';

export interface UserPreferences {
  displayName: string;
  avatarUrl: string;
  avatarColor: string;
  highContrast: boolean;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  displayName: '',
  avatarUrl: '',
  avatarColor: '#2563eb',
  highContrast: false,
};

@Injectable({ providedIn: 'root' })
export class UserPreferencesService {
  private readonly storageKey = 'user_preferences';
  private readonly _prefs = signal<UserPreferences>(DEFAULT_PREFERENCES);
  readonly prefs = this._prefs.asReadonly();
  private saveTimer: any;

  constructor(private readonly authApi: AuthService) {
    const fromStorage = localStorage.getItem(this.storageKey);
    if (fromStorage) {
      try {
        const parsed = JSON.parse(fromStorage) as Partial<UserPreferences>;
        this._prefs.set({ ...DEFAULT_PREFERENCES, ...parsed });
      } catch {
        this._prefs.set(DEFAULT_PREFERENCES);
      }
    }
  }

  update(patch: Partial<UserPreferences>, persistRemote = true): void {
    const next = { ...this._prefs(), ...patch };
    this._prefs.set(next);
    localStorage.setItem(this.storageKey, JSON.stringify(next));
    if (persistRemote) {
      this.scheduleRemoteSave(next);
    }
  }

  hydrateFromUser(user: AuthenticatedUser | null): void {
    if (!user) {
      return;
    }
    this.update(
      {
        displayName: user.displayName ?? this._prefs().displayName,
        avatarUrl: user.avatarUrl ?? this._prefs().avatarUrl,
        avatarColor: user.avatarColor ?? this._prefs().avatarColor,
        highContrast: user.highContrast ?? this._prefs().highContrast,
      },
      false
    );
  }

  private scheduleRemoteSave(prefs: UserPreferences): void {
    const token = localStorage.getItem('token');
    if (!token) {
      return;
    }
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
    }
    this.saveTimer = setTimeout(() => {
      this.authApi.updatePreferences({
        displayName: prefs.displayName,
        avatarUrl: prefs.avatarUrl,
        avatarColor: prefs.avatarColor,
        highContrast: prefs.highContrast,
      }).subscribe();
    }, 400);
  }
}
