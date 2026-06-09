import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private httpClient = inject(HttpClient);
  private router = inject(Router);

  login(username: string, password: string) {
    return this.httpClient.post<{ token: string }>('/api/auth/login', { username, password }).pipe(
      tap((response) => {
        localStorage.setItem('token', response.token);
      }),
    );
  }

  register(email: string, username: string, password: string) {
    return this.httpClient
      .post<{ token: string }>('/api/auth/register', { email, username, password })
      .pipe(
        tap((response) => {
          localStorage.setItem('token', response.token);
        }),
      );
  }

  clearToken() {
    localStorage.removeItem('token');
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }

  logout() {
    return this.httpClient.post('/api/auth/logout', null).pipe(
      tap(() => {
        this.clearToken();
        this.router.navigate(['/login']);
      }),
    );
  }
}
