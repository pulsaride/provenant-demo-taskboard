// Typed client of the REST endpoints that replace the JSF backing bean `admissionPatientChangeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionPatientChangeControllerOriginalPatientView, AdmissionPatientChangeControllerPatientView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AdmissionPatientChangeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/admissionPatientChangeController/navigateToChangeAdmissionPatient */
  navigateToChangeAdmissionPatient(): Observable<void> {
    return this.http.post<void>('/api/admissionPatientChangeController/navigateToChangeAdmissionPatient', null);
  }

  /** POST /api/admissionPatientChangeController/navigateToChangeAdmissionPatientFromProfile */
  navigateToChangeAdmissionPatientFromProfile(): Observable<void> {
    return this.http.post<void>('/api/admissionPatientChangeController/navigateToChangeAdmissionPatientFromProfile', null);
  }

  /** GET /api/admissionPatientChangeController/originalPatient */
  getOriginalPatient(): Observable<AdmissionPatientChangeControllerOriginalPatientView> {
    return this.http.get<AdmissionPatientChangeControllerOriginalPatientView>('/api/admissionPatientChangeController/originalPatient');
  }

  /** GET /api/admissionPatientChangeController/patient */
  getPatient(): Observable<AdmissionPatientChangeControllerPatientView> {
    return this.http.get<AdmissionPatientChangeControllerPatientView>('/api/admissionPatientChangeController/patient');
  }
}
