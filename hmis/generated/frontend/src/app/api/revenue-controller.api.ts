// Typed client of the REST endpoints that replace the JSF backing bean `revenueController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RevenueControllerFillRevenueReportRequest, RevenueControllerFillRevenueSummeryRequest, RevenueControllerRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RevenueControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/revenueController/fillRevenueReport */
  fillRevenueReport(body: RevenueControllerFillRevenueReportRequest): Observable<void> {
    return this.http.post<void>('/api/revenueController/fillRevenueReport', body);
  }

  /** POST /api/revenueController/fillRevenueSummery */
  fillRevenueSummery(body: RevenueControllerFillRevenueSummeryRequest): Observable<void> {
    return this.http.post<void>('/api/revenueController/fillRevenueSummery', body);
  }

  /** GET /api/revenueController/rows */
  getRows(): Observable<RevenueControllerRowsView[]> {
    return this.http.get<RevenueControllerRowsView[]>('/api/revenueController/rows');
  }

  /** GET /api/revenueController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/revenueController/toDate');
  }
}
