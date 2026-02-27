import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private API = '/api';

  login(payload: any): Observable<any> {
    return this.http.post<any>(`${this.API}/login`, payload).pipe(
      tap((res) => localStorage.setItem('token', res.token))
    );
  }

  register(payload: any): Observable<any> {
    return this.http.post<any>(`${this.API}/auth/register`, payload);
  }
}
