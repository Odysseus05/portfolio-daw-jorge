import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthCredentials, AuthResponse, AuthenticatedUser, RegisterPayload } from '../interfaces/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://127.0.0.1:8000/api';

  login(credentials: AuthCredentials) {
    return this.http.post<AuthResponse>(`${this.API_URL}/login_check`, credentials);
  }

  register(payload: RegisterPayload) {
    return this.http.post(`${this.API_URL}/auth/register`, payload);
  }

  getMe() {
    return this.http.get<AuthenticatedUser>(`${this.API_URL}/me`);
  }

  updatePreferences(payload: Partial<AuthenticatedUser>) {
    return this.http.patch<Partial<AuthenticatedUser>>(`${this.API_URL}/me/preferences`, payload);
  }
}
