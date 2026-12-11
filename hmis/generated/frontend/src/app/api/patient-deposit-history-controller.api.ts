// Typed client of the REST endpoints that replace the JSF backing bean `patientDepositHistoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientDepositHistoryControllerPatientDepositHistoryDtosView, PatientDepositHistoryControllerPatientView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientDepositHistoryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientDepositHistoryController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/patientDepositHistoryController/fromDate');
  }

  /** POST /api/patientDepositHistoryController/navigateToPatientDepositHistory */
  navigateToPatientDepositHistory(): Observable<void> {
    return this.http.post<void>('/api/patientDepositHistoryController/navigateToPatientDepositHistory', null);
  }

  /** GET /api/patientDepositHistoryController/patient */
  getPatient(): Observable<PatientDepositHistoryControllerPatientView> {
    return this.http.get<PatientDepositHistoryControllerPatientView>('/api/patientDepositHistoryController/patient');
  }

  /** GET /api/patientDepositHistoryController/patientDepositHistoryDtos */
  getPatientDepositHistoryDtos(): Observable<PatientDepositHistoryControllerPatientDepositHistoryDtosView[]> {
    return this.http.get<PatientDepositHistoryControllerPatientDepositHistoryDtosView[]>('/api/patientDepositHistoryController/patientDepositHistoryDtos');
  }

  /** GET /api/patientDepositHistoryController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/patientDepositHistoryController/toDate');
  }

  /** GET /api/patientDepositHistoryController/totalCredit */
  getTotalCredit(): Observable<number> {
    return this.http.get<number>('/api/patientDepositHistoryController/totalCredit');
  }

  /** GET /api/patientDepositHistoryController/totalDebit */
  getTotalDebit(): Observable<number> {
    return this.http.get<number>('/api/patientDepositHistoryController/totalDebit');
  }
}
