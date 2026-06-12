import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'An unexpected error occurred';
      if (error.error?.message) {
        message = error.error.message;
      } else if (error.status === 0) {
        message = 'Cannot connect to server. Is the backend running on port 8080?';
      } else if (error.status === 404) {
        message = 'Resource not found';
      } else if (error.status === 400) {
        message = error.error?.message || 'Invalid request';
      }
      snackBar.open(message, 'Close', { duration: 5000, panelClass: ['error-snackbar'] });
      return throwError(() => error);
    })
  );
};
