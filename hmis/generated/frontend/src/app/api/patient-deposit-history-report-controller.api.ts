// Typed client of the REST endpoints that replace the JSF backing bean `patientDepositHistoryReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientDepositHistoryReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientDepositHistoryReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/patientDepositHistoryReportController/fromDate');
  }

  /** POST /api/patientDepositHistoryReportController/navigateToPatientDepositHistoriesReport */
  navigateToPatientDepositHistoriesReport(): Observable<void> {
    return this.http.post<void>('/api/patientDepositHistoryReportController/navigateToPatientDepositHistoriesReport', null);
  }

  /** GET /api/patientDepositHistoryReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/patientDepositHistoryReportController/toDate');
  }

  /** GET /api/patientDepositHistoryReportController/totalCredit */
  getTotalCredit(): Observable<number> {
    return this.http.get<number>('/api/patientDepositHistoryReportController/totalCredit');
  }

  /** GET /api/patientDepositHistoryReportController/totalDebit */
  getTotalDebit(): Observable<number> {
    return this.http.get<number>('/api/patientDepositHistoryReportController/totalDebit');
  }
}
