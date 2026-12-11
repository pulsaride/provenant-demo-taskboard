// Typed client of the REST endpoints that replace the JSF backing bean `tatHourlyReport`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TatHourlyReportReportDataView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TatHourlyReportApi {
  private readonly http = inject(HttpClient);

  /** GET /api/tatHourlyReport/currentDate */
  getCurrentDate(): Observable<string> {
    return this.http.get<string>('/api/tatHourlyReport/currentDate');
  }

  /** GET /api/tatHourlyReport/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/tatHourlyReport/fromDate');
  }

  /** GET /api/tatHourlyReport/reportData */
  getReportData(): Observable<TatHourlyReportReportDataView[]> {
    return this.http.get<TatHourlyReportReportDataView[]>('/api/tatHourlyReport/reportData');
  }

  /** GET /api/tatHourlyReport/resultStatus */
  getResultStatus(): Observable<string> {
    return this.http.get<string>('/api/tatHourlyReport/resultStatus');
  }

  /** GET /api/tatHourlyReport/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/tatHourlyReport/toDate');
  }

  /** GET /api/tatHourlyReport/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/tatHourlyReport/visitType');
  }
}
