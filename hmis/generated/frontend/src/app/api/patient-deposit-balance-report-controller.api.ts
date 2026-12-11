// Typed client of the REST endpoints that replace the JSF backing bean `patientDepositBalanceReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientDepositBalanceReportControllerPatientDepositBalanceDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientDepositBalanceReportControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/patientDepositBalanceReportController/navigateToPatientDepositBalanceReport */
  navigateToPatientDepositBalanceReport(): Observable<void> {
    return this.http.post<void>('/api/patientDepositBalanceReportController/navigateToPatientDepositBalanceReport', null);
  }

  /** GET /api/patientDepositBalanceReportController/patientDepositBalanceDtos */
  getPatientDepositBalanceDtos(): Observable<PatientDepositBalanceReportControllerPatientDepositBalanceDtosView[]> {
    return this.http.get<PatientDepositBalanceReportControllerPatientDepositBalanceDtosView[]>('/api/patientDepositBalanceReportController/patientDepositBalanceDtos');
  }

  /** GET /api/patientDepositBalanceReportController/reportDate */
  getReportDate(): Observable<string> {
    return this.http.get<string>('/api/patientDepositBalanceReportController/reportDate');
  }

  /** GET /api/patientDepositBalanceReportController/totalBalance */
  getTotalBalance(): Observable<number> {
    return this.http.get<number>('/api/patientDepositBalanceReportController/totalBalance');
  }
}
