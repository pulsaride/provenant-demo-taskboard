// Typed client of the REST endpoints that replace the JSF backing bean `consolidatedIncomeReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConsolidatedIncomeReportControllerCollectingCentreRowsView, ConsolidatedIncomeReportControllerProcessReportRequest, ConsolidatedIncomeReportControllerServiceRowsView, ConsolidatedIncomeReportControllerWardRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ConsolidatedIncomeReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/consolidatedIncomeReportController/collectingCentreRows */
  getCollectingCentreRows(): Observable<ConsolidatedIncomeReportControllerCollectingCentreRowsView[]> {
    return this.http.get<ConsolidatedIncomeReportControllerCollectingCentreRowsView[]>('/api/consolidatedIncomeReportController/collectingCentreRows');
  }

  /** GET /api/consolidatedIncomeReportController/collectingCentreTotal */
  getCollectingCentreTotal(): Observable<number> {
    return this.http.get<number>('/api/consolidatedIncomeReportController/collectingCentreTotal');
  }

  /** GET /api/consolidatedIncomeReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/consolidatedIncomeReportController/fromDate');
  }

  /** GET /api/consolidatedIncomeReportController/grandTotal */
  getGrandTotal(): Observable<number> {
    return this.http.get<number>('/api/consolidatedIncomeReportController/grandTotal');
  }

  /** POST /api/consolidatedIncomeReportController/navigateToConsolidatedIncomeReport */
  navigateToConsolidatedIncomeReport(): Observable<void> {
    return this.http.post<void>('/api/consolidatedIncomeReportController/navigateToConsolidatedIncomeReport', null);
  }

  /** POST /api/consolidatedIncomeReportController/processReport */
  processReport(body: ConsolidatedIncomeReportControllerProcessReportRequest): Observable<void> {
    return this.http.post<void>('/api/consolidatedIncomeReportController/processReport', body);
  }

  /** GET /api/consolidatedIncomeReportController/serviceRows */
  getServiceRows(): Observable<ConsolidatedIncomeReportControllerServiceRowsView[]> {
    return this.http.get<ConsolidatedIncomeReportControllerServiceRowsView[]>('/api/consolidatedIncomeReportController/serviceRows');
  }

  /** GET /api/consolidatedIncomeReportController/serviceTotal */
  getServiceTotal(): Observable<number> {
    return this.http.get<number>('/api/consolidatedIncomeReportController/serviceTotal');
  }

  /** GET /api/consolidatedIncomeReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/consolidatedIncomeReportController/toDate');
  }

  /** GET /api/consolidatedIncomeReportController/wardDiscountTotal */
  getWardDiscountTotal(): Observable<number> {
    return this.http.get<number>('/api/consolidatedIncomeReportController/wardDiscountTotal');
  }

  /** GET /api/consolidatedIncomeReportController/wardMedicineTotal */
  getWardMedicineTotal(): Observable<number> {
    return this.http.get<number>('/api/consolidatedIncomeReportController/wardMedicineTotal');
  }

  /** GET /api/consolidatedIncomeReportController/wardNetTotal */
  getWardNetTotal(): Observable<number> {
    return this.http.get<number>('/api/consolidatedIncomeReportController/wardNetTotal');
  }

  /** GET /api/consolidatedIncomeReportController/wardOtherTotal */
  getWardOtherTotal(): Observable<number> {
    return this.http.get<number>('/api/consolidatedIncomeReportController/wardOtherTotal');
  }

  /** GET /api/consolidatedIncomeReportController/wardProfessionalTotal */
  getWardProfessionalTotal(): Observable<number> {
    return this.http.get<number>('/api/consolidatedIncomeReportController/wardProfessionalTotal');
  }

  /** GET /api/consolidatedIncomeReportController/wardRows */
  getWardRows(): Observable<ConsolidatedIncomeReportControllerWardRowsView[]> {
    return this.http.get<ConsolidatedIncomeReportControllerWardRowsView[]>('/api/consolidatedIncomeReportController/wardRows');
  }
}
