// Typed client of the REST endpoints that replace the JSF backing bean `patientDepositSearchController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientDepositSearchControllerPatientDepositBillDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientDepositSearchControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientDepositSearchController/billNo */
  getBillNo(): Observable<string> {
    return this.http.get<string>('/api/patientDepositSearchController/billNo');
  }

  /** GET /api/patientDepositSearchController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/patientDepositSearchController/fromDate');
  }

  /** POST /api/patientDepositSearchController/navigateToPatientDepositReturnSearch */
  navigateToPatientDepositReturnSearch(): Observable<void> {
    return this.http.post<void>('/api/patientDepositSearchController/navigateToPatientDepositReturnSearch', null);
  }

  /** POST /api/patientDepositSearchController/navigateToPatientDepositSearch */
  navigateToPatientDepositSearch(): Observable<void> {
    return this.http.post<void>('/api/patientDepositSearchController/navigateToPatientDepositSearch', null);
  }

  /** GET /api/patientDepositSearchController/patientDepositBillDtos */
  getPatientDepositBillDtos(): Observable<PatientDepositSearchControllerPatientDepositBillDtosView[]> {
    return this.http.get<PatientDepositSearchControllerPatientDepositBillDtosView[]>('/api/patientDepositSearchController/patientDepositBillDtos');
  }

  /** GET /api/patientDepositSearchController/patientName */
  getPatientName(): Observable<string> {
    return this.http.get<string>('/api/patientDepositSearchController/patientName');
  }

  /** GET /api/patientDepositSearchController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/patientDepositSearchController/toDate');
  }

  /** GET /api/patientDepositSearchController/totalNetValue */
  getTotalNetValue(): Observable<number> {
    return this.http.get<number>('/api/patientDepositSearchController/totalNetValue');
  }
}
