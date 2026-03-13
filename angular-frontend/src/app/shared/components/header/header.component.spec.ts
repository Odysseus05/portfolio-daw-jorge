import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';
import { computed, signal } from '@angular/core';
import { HeaderComponent } from './header.component';
import { AuthStore } from '../../services/auth-store';
import { UserPreferencesService } from '../../services/user-preferences.service';
import { AuthService } from '../../services/auth';
import { of } from 'rxjs';

class MockAuthStore {
  private readonly _token = signal<string | null>(null);
  readonly token = this._token.asReadonly();
  readonly user = signal<any | null>(null);
  readonly isLoggedIn = computed(() => !!this.token());
  readonly isAdmin = computed(() => this.user()?.roles?.includes('ROLE_ADMIN') ?? false);

  setSession(token: string): void {
    this._token.set(token);
  }

  setUser(user: any | null): void {
    this.user.set(user);
  }

  clearSession(): void {
    this._token.set(null);
    this.user.set(null);
  }
}

describe('HeaderComponent', () => {
  let router: Router;
  let authStore: MockAuthStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent, RouterTestingModule],
      providers: [
        { provide: AuthStore, useClass: MockAuthStore },
        { provide: AuthService, useValue: { updatePreferences: () => of({}) } },
        UserPreferencesService,
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    authStore = TestBed.inject(AuthStore) as unknown as MockAuthStore;
  });

  it('should show Admin link only for admin users', () => {
    const fixture = TestBed.createComponent(HeaderComponent);
    authStore.setSession('token');
    authStore.setUser({ roles: ['ROLE_USER'] });
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css('a[routerLink=\"/admin\"]'))).toBeNull();

    authStore.setUser({ roles: ['ROLE_ADMIN'] });
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css('a[routerLink=\"/admin\"]'))).not.toBeNull();
  });

  it('should clear session and navigate on logout', () => {
    const fixture = TestBed.createComponent(HeaderComponent);
    const navigateSpy = spyOn(router, 'navigateByUrl');
    const clearSpy = spyOn(authStore, 'clearSession').and.callThrough();

    authStore.setSession('token');
    authStore.setUser({ roles: ['ROLE_USER'], email: 'user@example.com' });
    fixture.detectChanges();

    const logoutButton = fixture.debugElement.query(By.css('[data-testid=\"logout\"]'));
    logoutButton.nativeElement.click();

    expect(clearSpy).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith('/');
  });
});
