// Typed client of the REST endpoints that replace the JSF backing bean `inwardManagementReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardManagementReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardManagementReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardManagementReportController/fromDate');
  }

  /** GET /api/inwardManagementReportController/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/inwardManagementReportController/reportType');
  }

  /** GET /api/inwardManagementReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardManagementReportController/toDate');
  }
}
