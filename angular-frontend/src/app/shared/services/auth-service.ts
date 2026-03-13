import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthCredentials, RegisterPayload, AuthResponse, AuthenticatedUser } from '../interfaces/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://127.0.0.1:8000/api';

  login(payload: AuthCredentials): Observable<AuthResponse> {
    console.log('%c --- Login iniciado ---', 'background: #222; color: #bada55');
    console.log('Payload enviado:', payload);
    return this.http.post<AuthResponse>(`${this.API_URL}/login_check`, payload).pipe(
      tap((res) => {
        if (res.token) {
          localStorage.setItem('token', res.token);
          console.log('✅ Token guardado correctamente');
        }
      })
    );
  }

  register(payload: RegisterPayload): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.API_URL}/auth/register`, payload);
  }

  getMe(): Observable<AuthenticatedUser> {
    return this.http.get<AuthenticatedUser>(`${this.API_URL}/me`);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
  }
}
