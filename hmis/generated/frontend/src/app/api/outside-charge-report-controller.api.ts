// Typed client of the REST endpoints that replace the JSF backing bean `outsideChargeReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OutsideChargeReportControllerReportRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OutsideChargeReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/outsideChargeReportController/dischargeFromDate */
  getDischargeFromDate(): Observable<string> {
    return this.http.get<string>('/api/outsideChargeReportController/dischargeFromDate');
  }

  /** GET /api/outsideChargeReportController/dischargeToDate */
  getDischargeToDate(): Observable<string> {
    return this.http.get<string>('/api/outsideChargeReportController/dischargeToDate');
  }

  /** GET /api/outsideChargeReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/outsideChargeReportController/fromDate');
  }

  /** GET /api/outsideChargeReportController/invoiceApprovedFromDate */
  getInvoiceApprovedFromDate(): Observable<string> {
    return this.http.get<string>('/api/outsideChargeReportController/invoiceApprovedFromDate');
  }

  /** GET /api/outsideChargeReportController/invoiceApprovedToDate */
  getInvoiceApprovedToDate(): Observable<string> {
    return this.http.get<string>('/api/outsideChargeReportController/invoiceApprovedToDate');
  }

  /** GET /api/outsideChargeReportController/paidType */
  getPaidType(): Observable<string> {
    return this.http.get<string>('/api/outsideChargeReportController/paidType');
  }

  /** GET /api/outsideChargeReportController/reportRows */
  getReportRows(): Observable<OutsideChargeReportControllerReportRowsView[]> {
    return this.http.get<OutsideChargeReportControllerReportRowsView[]>('/api/outsideChargeReportController/reportRows');
  }

  /** GET /api/outsideChargeReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/outsideChargeReportController/toDate');
  }
}
