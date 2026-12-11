// Typed client of the REST endpoints that replace the JSF backing bean `patientSpecificDepositHistoryReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientSpecificDepositHistoryReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientSpecificDepositHistoryReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/patientSpecificDepositHistoryReportController/fromDate');
  }

  /** POST /api/patientSpecificDepositHistoryReportController/navigateToPatientSpecificDepositHistoriesReport */
  navigateToPatientSpecificDepositHistoriesReport(): Observable<void> {
    return this.http.post<void>('/api/patientSpecificDepositHistoryReportController/navigateToPatientSpecificDepositHistoriesReport', null);
  }

  /** GET /api/patientSpecificDepositHistoryReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/patientSpecificDepositHistoryReportController/toDate');
  }

  /** GET /api/patientSpecificDepositHistoryReportController/totalCredit */
  getTotalCredit(): Observable<number> {
    return this.http.get<number>('/api/patientSpecificDepositHistoryReportController/totalCredit');
  }

  /** GET /api/patientSpecificDepositHistoryReportController/totalDebit */
  getTotalDebit(): Observable<number> {
    return this.http.get<number>('/api/patientSpecificDepositHistoryReportController/totalDebit');
  }
}
