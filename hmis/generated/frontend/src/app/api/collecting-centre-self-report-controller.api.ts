// Typed client of the REST endpoints that replace the JSF backing bean `collectingCentreSelfReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CollectingCentreSelfReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/collectingCentreSelfReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/collectingCentreSelfReportController/fromDate');
  }

  /** POST /api/collectingCentreSelfReportController/navigateToReceiptReport */
  navigateToReceiptReport(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfReportController/navigateToReceiptReport', null);
  }

  /** POST /api/collectingCentreSelfReportController/navigateToReports */
  navigateToReports(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfReportController/navigateToReports', null);
  }

  /** GET /api/collectingCentreSelfReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/collectingCentreSelfReportController/toDate');
  }
}
