// Typed client of the REST endpoints that replace the JSF backing bean `inwardIntrimBillSearchController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, InwardIntrimBillSearchControllerResultsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardIntrimBillSearchControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardIntrimBillSearchController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/inwardIntrimBillSearchController/admissionStatus');
  }

  /** GET /api/inwardIntrimBillSearchController/bhtNo */
  getBhtNo(): Observable<string> {
    return this.http.get<string>('/api/inwardIntrimBillSearchController/bhtNo');
  }

  /** GET /api/inwardIntrimBillSearchController/billNo */
  getBillNo(): Observable<string> {
    return this.http.get<string>('/api/inwardIntrimBillSearchController/billNo');
  }

  /** GET /api/inwardIntrimBillSearchController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardIntrimBillSearchController/fromDate');
  }

  /** GET /api/inwardIntrimBillSearchController/mrnOrPhn */
  getMrnOrPhn(): Observable<string> {
    return this.http.get<string>('/api/inwardIntrimBillSearchController/mrnOrPhn');
  }

  /** GET /api/inwardIntrimBillSearchController/occupation */
  getOccupation(): Observable<string> {
    return this.http.get<string>('/api/inwardIntrimBillSearchController/occupation');
  }

  /** GET /api/inwardIntrimBillSearchController/patientIdentityNumber */
  getPatientIdentityNumber(): Observable<string> {
    return this.http.get<string>('/api/inwardIntrimBillSearchController/patientIdentityNumber');
  }

  /** GET /api/inwardIntrimBillSearchController/patientName */
  getPatientName(): Observable<string> {
    return this.http.get<string>('/api/inwardIntrimBillSearchController/patientName');
  }

  /** GET /api/inwardIntrimBillSearchController/patientPhone */
  getPatientPhone(): Observable<string> {
    return this.http.get<string>('/api/inwardIntrimBillSearchController/patientPhone');
  }

  /** GET /api/inwardIntrimBillSearchController/results */
  getResults(): Observable<InwardIntrimBillSearchControllerResultsView[]> {
    return this.http.get<InwardIntrimBillSearchControllerResultsView[]>('/api/inwardIntrimBillSearchController/results');
  }

  /** GET /api/inwardIntrimBillSearchController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardIntrimBillSearchController/toDate');
  }
}
