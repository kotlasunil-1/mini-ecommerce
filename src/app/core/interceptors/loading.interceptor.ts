import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { finalize, catchError } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  constructor(private loading: LoadingService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // don't show loader for asset fetches if you don't want; here we show for all
    this.loading.show();
    return next.handle(req).pipe(
      catchError((err: HttpErrorResponse) => {
        // centralized error handling can go here; for now rethrow
        return throwError(() => err);
      }),
      finalize(() => this.loading.hide())
    );
  }
}
