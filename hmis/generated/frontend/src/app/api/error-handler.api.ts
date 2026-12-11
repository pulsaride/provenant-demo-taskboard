// Typed client of the REST endpoints that replace the JSF backing bean `errorHandler`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ErrorHandlerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/errorHandler/errorTimeWithTimezone */
  getErrorTimeWithTimezone(): Observable<string> {
    return this.http.get<string>('/api/errorHandler/errorTimeWithTimezone');
  }

  /** GET /api/errorHandler/exceptionType */
  getExceptionType(): Observable<string> {
    return this.http.get<string>('/api/errorHandler/exceptionType');
  }

  /** GET /api/errorHandler/message */
  getMessage(): Observable<string> {
    return this.http.get<string>('/api/errorHandler/message');
  }

  /** GET /api/errorHandler/requestURI */
  getRequestURI(): Observable<string> {
    return this.http.get<string>('/api/errorHandler/requestURI');
  }

  /** GET /api/errorHandler/stackTrace */
  getStackTrace(): Observable<string> {
    return this.http.get<string>('/api/errorHandler/stackTrace');
  }

  /** GET /api/errorHandler/statusCode */
  getStatusCode(): Observable<string> {
    return this.http.get<string>('/api/errorHandler/statusCode');
  }
}
