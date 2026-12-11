// Typed client of the REST endpoints that replace the JSF backing bean `reportLogController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReportLogControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/reportLogController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/reportLogController/fromDate');
  }

  /** GET /api/reportLogController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/reportLogController/toDate');
  }
}
