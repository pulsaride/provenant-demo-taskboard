// Typed client of the REST endpoints that replace the JSF backing bean `quickBookReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { QuickBookReportControllerQuickBookFormatsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class QuickBookReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/quickBookReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/quickBookReportController/fromDate');
  }

  /** POST /api/quickBookReportController/listnerReportNameChange */
  listnerReportNameChange(): Observable<void> {
    return this.http.post<void>('/api/quickBookReportController/listnerReportNameChange', null);
  }

  /** POST /api/quickBookReportController/navigateToDailyReturnImportForQbReport */
  navigateToDailyReturnImportForQbReport(): Observable<void> {
    return this.http.post<void>('/api/quickBookReportController/navigateToDailyReturnImportForQbReport', null);
  }

  /** GET /api/quickBookReportController/quickBookFormats */
  getQuickBookFormats(): Observable<QuickBookReportControllerQuickBookFormatsView[]> {
    return this.http.get<QuickBookReportControllerQuickBookFormatsView[]>('/api/quickBookReportController/quickBookFormats');
  }

  /** GET /api/quickBookReportController/report */
  getReport(): Observable<string> {
    return this.http.get<string>('/api/quickBookReportController/report');
  }

  /** GET /api/quickBookReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/quickBookReportController/toDate');
  }

  /** GET /api/quickBookReportController/withProfessionalFee */
  getWithProfessionalFee(): Observable<boolean> {
    return this.http.get<boolean>('/api/quickBookReportController/withProfessionalFee');
  }
}
