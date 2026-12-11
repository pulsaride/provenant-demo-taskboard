// Typed client of the REST endpoints that replace the JSF backing bean `patientSpecificDepositBalanceReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientSpecificDepositBalanceReportControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/patientSpecificDepositBalanceReportController/navigateToPatientSpecificDepositBalanceReport */
  navigateToPatientSpecificDepositBalanceReport(): Observable<void> {
    return this.http.post<void>('/api/patientSpecificDepositBalanceReportController/navigateToPatientSpecificDepositBalanceReport', null);
  }

  /** GET /api/patientSpecificDepositBalanceReportController/patientDepositBalanceDtos */
  getPatientDepositBalanceDtos(): Observable<PatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView[]> {
    return this.http.get<PatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView[]>('/api/patientSpecificDepositBalanceReportController/patientDepositBalanceDtos');
  }

  /** GET /api/patientSpecificDepositBalanceReportController/reportDate */
  getReportDate(): Observable<string> {
    return this.http.get<string>('/api/patientSpecificDepositBalanceReportController/reportDate');
  }

  /** GET /api/patientSpecificDepositBalanceReportController/totalBalance */
  getTotalBalance(): Observable<number> {
    return this.http.get<number>('/api/patientSpecificDepositBalanceReportController/totalBalance');
  }
}
