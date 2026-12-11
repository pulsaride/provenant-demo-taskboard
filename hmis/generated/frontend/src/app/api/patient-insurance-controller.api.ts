// Typed client of the REST endpoints that replace the JSF backing bean `patientInsuranceController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientInsuranceControllerInsuranceProfilesView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientInsuranceControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientInsuranceController/insuranceProfiles */
  getInsuranceProfiles(): Observable<PatientInsuranceControllerInsuranceProfilesView[]> {
    return this.http.get<PatientInsuranceControllerInsuranceProfilesView[]>('/api/patientInsuranceController/insuranceProfiles');
  }
}
