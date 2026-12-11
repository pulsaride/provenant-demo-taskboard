// Typed client of the REST endpoints that replace the JSF backing bean `inwardCombinedPaymentReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardCombinedPaymentReportControllerGenerateReportRequest, InwardCombinedPaymentReportControllerGroupsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardCombinedPaymentReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardCombinedPaymentReportController/cancelledCount */
  getCancelledCount(): Observable<number> {
    return this.http.get<number>('/api/inwardCombinedPaymentReportController/cancelledCount');
  }

  /** GET /api/inwardCombinedPaymentReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardCombinedPaymentReportController/fromDate');
  }

  /** POST /api/inwardCombinedPaymentReportController/generateReport */
  generateReport(body: InwardCombinedPaymentReportControllerGenerateReportRequest): Observable<void> {
    return this.http.post<void>('/api/inwardCombinedPaymentReportController/generateReport', body);
  }

  /** GET /api/inwardCombinedPaymentReportController/grandTotal */
  getGrandTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardCombinedPaymentReportController/grandTotal');
  }

  /** GET /api/inwardCombinedPaymentReportController/groups */
  getGroups(): Observable<InwardCombinedPaymentReportControllerGroupsView[]> {
    return this.http.get<InwardCombinedPaymentReportControllerGroupsView[]>('/api/inwardCombinedPaymentReportController/groups');
  }

  /** POST /api/inwardCombinedPaymentReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/inwardCombinedPaymentReportController/makeNull', null);
  }

  /** GET /api/inwardCombinedPaymentReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardCombinedPaymentReportController/toDate');
  }

  /** GET /api/inwardCombinedPaymentReportController/totalCancelled */
  getTotalCancelled(): Observable<number> {
    return this.http.get<number>('/api/inwardCombinedPaymentReportController/totalCancelled');
  }

  /** GET /api/inwardCombinedPaymentReportController/totalCashIn */
  getTotalCashIn(): Observable<number> {
    return this.http.get<number>('/api/inwardCombinedPaymentReportController/totalCashIn');
  }

  /** GET /api/inwardCombinedPaymentReportController/totalCashOut */
  getTotalCashOut(): Observable<number> {
    return this.http.get<number>('/api/inwardCombinedPaymentReportController/totalCashOut');
  }

  /** GET /api/inwardCombinedPaymentReportController/viewMode */
  getViewMode(): Observable<string> {
    return this.http.get<string>('/api/inwardCombinedPaymentReportController/viewMode');
  }
}
