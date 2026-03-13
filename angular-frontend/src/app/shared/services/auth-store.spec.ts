import { TestBed } from '@angular/core/testing';
import { ApplicationRef } from '@angular/core';
import { of } from 'rxjs';
import { AuthStore } from './auth-store';
import { AuthService } from './auth';
import { UserPreferencesService } from './user-preferences.service';

class AuthServiceStub {
  login() {
    return of({ token: 'token' });
  }
  getMe() {
    return of({ id: 1, email: 'user@example.com', roles: ['ROLE_USER'] });
  }
}

class ApplicationRefStub {
  tick(): void {}
}

describe('AuthStore', () => {
  let store: AuthStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        AuthStore,
        { provide: AuthService, useClass: AuthServiceStub },
        { provide: ApplicationRef, useClass: ApplicationRefStub },
        UserPreferencesService,
      ],
    });
    store = TestBed.inject(AuthStore);
  });

  it('should clear session and remove token', () => {
    store.setSession('abc');
    store.setUser({ id: 1, email: 'user@example.com', roles: ['ROLE_USER'] } as any);

    store.clearSession();

    expect(store.token()).toBeNull();
    expect(store.user()).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('should compute admin role correctly', () => {
    store.setUser({ roles: ['ROLE_USER'] } as any);
    expect(store.isAdmin()).toBeFalse();

    store.setUser({ roles: ['ROLE_ADMIN'] } as any);
    expect(store.isAdmin()).toBeTrue();
  });
});
