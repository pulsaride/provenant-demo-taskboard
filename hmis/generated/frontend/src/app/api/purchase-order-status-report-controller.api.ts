// Typed client of the REST endpoints that replace the JSF backing bean `purchaseOrderStatusReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PurchaseOrderStatusReportControllerRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PurchaseOrderStatusReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/purchaseOrderStatusReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/purchaseOrderStatusReportController/fromDate');
  }

  /** POST /api/purchaseOrderStatusReportController/navigateToPurchaseOrderStatusReport */
  navigateToPurchaseOrderStatusReport(): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderStatusReportController/navigateToPurchaseOrderStatusReport', null);
  }

  /** GET /api/purchaseOrderStatusReportController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/purchaseOrderStatusReportController/netTotal');
  }

  /** GET /api/purchaseOrderStatusReportController/rows */
  getRows(): Observable<PurchaseOrderStatusReportControllerRowsView[]> {
    return this.http.get<PurchaseOrderStatusReportControllerRowsView[]>('/api/purchaseOrderStatusReportController/rows');
  }

  /** GET /api/purchaseOrderStatusReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/purchaseOrderStatusReportController/toDate');
  }
}
