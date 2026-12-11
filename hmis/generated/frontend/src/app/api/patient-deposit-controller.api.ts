// Typed client of the REST endpoints that replace the JSF backing bean `patientDepositController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientDepositControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/patientDepositController/clearDataForPatientDepositHistory */
  clearDataForPatientDepositHistory(): Observable<void> {
    return this.http.post<void>('/api/patientDepositController/clearDataForPatientDepositHistory', null);
  }

  /** POST /api/patientDepositController/navigateToAddNewPatientDeposit */
  navigateToAddNewPatientDeposit(): Observable<void> {
    return this.http.post<void>('/api/patientDepositController/navigateToAddNewPatientDeposit', null);
  }

  /** POST /api/patientDepositController/navigateToNewPatientDepositCancel */
  navigateToNewPatientDepositCancel(): Observable<void> {
    return this.http.post<void>('/api/patientDepositController/navigateToNewPatientDepositCancel', null);
  }

  /** POST /api/patientDepositController/navigateToReturnPatientDeposit */
  navigateToReturnPatientDeposit(): Observable<void> {
    return this.http.post<void>('/api/patientDepositController/navigateToReturnPatientDeposit', null);
  }

  /** GET /api/patientDepositController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/patientDepositController/patientDetailsEditable');
  }

  /** POST /api/patientDepositController/settlePatientDepositCancel */
  settlePatientDepositCancel(): Observable<void> {
    return this.http.post<void>('/api/patientDepositController/settlePatientDepositCancel', null);
  }
}
