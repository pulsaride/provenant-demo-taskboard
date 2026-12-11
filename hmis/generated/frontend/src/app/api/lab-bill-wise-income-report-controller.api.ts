// Typed client of the REST endpoints that replace the JSF backing bean `labBillWiseIncomeReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LabBillWiseIncomeReportControllerGrandTotalsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabBillWiseIncomeReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/labBillWiseIncomeReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/labBillWiseIncomeReportController/fromDate');
  }

  /** GET /api/labBillWiseIncomeReportController/grandTotals */
  getGrandTotals(): Observable<LabBillWiseIncomeReportControllerGrandTotalsView> {
    return this.http.get<LabBillWiseIncomeReportControllerGrandTotalsView>('/api/labBillWiseIncomeReportController/grandTotals');
  }

  /** POST /api/labBillWiseIncomeReportController/navigateToReport */
  navigateToReport(): Observable<void> {
    return this.http.post<void>('/api/labBillWiseIncomeReportController/navigateToReport', null);
  }

  /** GET /api/labBillWiseIncomeReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/labBillWiseIncomeReportController/toDate');
  }

  /** GET /api/labBillWiseIncomeReportController/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/labBillWiseIncomeReportController/visitType');
  }
}
