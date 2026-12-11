// Typed client of the REST endpoints that replace the JSF backing bean `laboratoryDoctorDashboardController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientInvestigationStatus } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LaboratoryDoctorDashboardControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/laboratoryDoctorDashboardController/bhtNo */
  getBhtNo(): Observable<string> {
    return this.http.get<string>('/api/laboratoryDoctorDashboardController/bhtNo');
  }

  /** GET /api/laboratoryDoctorDashboardController/billNo */
  getBillNo(): Observable<string> {
    return this.http.get<string>('/api/laboratoryDoctorDashboardController/billNo');
  }

  /** GET /api/laboratoryDoctorDashboardController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/laboratoryDoctorDashboardController/fromDate');
  }

  /** GET /api/laboratoryDoctorDashboardController/investigationName */
  getInvestigationName(): Observable<string> {
    return this.http.get<string>('/api/laboratoryDoctorDashboardController/investigationName');
  }

  /** POST /api/laboratoryDoctorDashboardController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/laboratoryDoctorDashboardController/makeNull', null);
  }

  /** POST /api/laboratoryDoctorDashboardController/navigateToDoctorDashboard */
  navigateToDoctorDashboard(): Observable<void> {
    return this.http.post<void>('/api/laboratoryDoctorDashboardController/navigateToDoctorDashboard', null);
  }

  /** GET /api/laboratoryDoctorDashboardController/patientInvestigationStatus */
  getPatientInvestigationStatus(): Observable<PatientInvestigationStatus> {
    return this.http.get<PatientInvestigationStatus>('/api/laboratoryDoctorDashboardController/patientInvestigationStatus');
  }

  /** GET /api/laboratoryDoctorDashboardController/patientName */
  getPatientName(): Observable<string> {
    return this.http.get<string>('/api/laboratoryDoctorDashboardController/patientName');
  }

  /** GET /api/laboratoryDoctorDashboardController/sampleId */
  getSampleId(): Observable<string> {
    return this.http.get<string>('/api/laboratoryDoctorDashboardController/sampleId');
  }

  /** GET /api/laboratoryDoctorDashboardController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/laboratoryDoctorDashboardController/toDate');
  }

  /** GET /api/laboratoryDoctorDashboardController/type */
  getType(): Observable<string> {
    return this.http.get<string>('/api/laboratoryDoctorDashboardController/type');
  }
}
