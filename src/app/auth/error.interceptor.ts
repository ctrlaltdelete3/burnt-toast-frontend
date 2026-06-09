import { HttpBackend, HttpClient, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const httpBackend = inject(HttpBackend);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error) => {
      //note: this is to prevent infinite loop: if the refresh endpoint itself returns 401, don't try to refresh again
      if (error.status === 401 && !req.url.includes('/api/auth/refresh')) {
        const refreshClient = new HttpClient(httpBackend);
        return refreshClient.post<{ token: string }>('/api/auth/refresh', null).pipe(
          switchMap((response) => {
            localStorage.setItem('token', response.token);
            const newRequest = req.clone({
              headers: req.headers.set('Authorization', `Bearer ${response.token}`),
            });
            return next(newRequest);
          }),
          //TODO: change this later on - save current URL before redirecting to login, then redirect back to original req after successful login
          catchError((refreshError) => {
            router.navigate(['/login']);
            return throwError(() => refreshError);
          }),
        );
      }
      return throwError(() => error);
    }),
  );
};
