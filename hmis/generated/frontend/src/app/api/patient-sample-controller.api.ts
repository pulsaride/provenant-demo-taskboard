// Typed client of the REST endpoints that replace the JSF backing bean `patientSampleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientSampleControllerListPatientSamplesRequest, PatientSampleControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientSampleControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientSampleController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/patientSampleController/fromDate');
  }

  /** POST /api/patientSampleController/listPatientSamples */
  listPatientSamples(body: PatientSampleControllerListPatientSamplesRequest): Observable<void> {
    return this.http.post<void>('/api/patientSampleController/listPatientSamples', body);
  }

  /** POST /api/patientSampleController/saveSelected */
  saveSelected(body: PatientSampleControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/patientSampleController/saveSelected', body);
  }

  /** GET /api/patientSampleController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/patientSampleController/toDate');
  }
}
