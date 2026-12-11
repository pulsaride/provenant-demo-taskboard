// Typed client of the REST endpoints that replace the JSF backing bean `patientMergeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientMergeStatus } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientMergeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientMergeController/detMaxResults */
  getDetMaxResults(): Observable<number> {
    return this.http.get<number>('/api/patientMergeController/detMaxResults');
  }

  /** GET /api/patientMergeController/historyFromDate */
  getHistoryFromDate(): Observable<string> {
    return this.http.get<string>('/api/patientMergeController/historyFromDate');
  }

  /** GET /api/patientMergeController/historyMergedByUsername */
  getHistoryMergedByUsername(): Observable<string> {
    return this.http.get<string>('/api/patientMergeController/historyMergedByUsername');
  }

  /** GET /api/patientMergeController/historyStatus */
  getHistoryStatus(): Observable<PatientMergeStatus> {
    return this.http.get<PatientMergeStatus>('/api/patientMergeController/historyStatus');
  }

  /** GET /api/patientMergeController/historyToDate */
  getHistoryToDate(): Observable<string> {
    return this.http.get<string>('/api/patientMergeController/historyToDate');
  }

  /** GET /api/patientMergeController/mergeReason */
  getMergeReason(): Observable<string> {
    return this.http.get<string>('/api/patientMergeController/mergeReason');
  }

  /** GET /api/patientMergeController/mergeStatusValues */
  getMergeStatusValues(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/patientMergeController/mergeStatusValues');
  }

  /** POST /api/patientMergeController/navigateToPatientDataManagement */
  navigateToPatientDataManagement(): Observable<void> {
    return this.http.post<void>('/api/patientMergeController/navigateToPatientDataManagement', null);
  }

  /** GET /api/patientMergeController/probMaxPairs */
  getProbMaxPairs(): Observable<number> {
    return this.http.get<number>('/api/patientMergeController/probMaxPairs');
  }

  /** GET /api/patientMergeController/probNameThreshold */
  getProbNameThreshold(): Observable<number> {
    return this.http.get<number>('/api/patientMergeController/probNameThreshold');
  }
}
