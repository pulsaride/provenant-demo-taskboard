// Typed client of the REST endpoints that replace the JSF backing bean `patientEncounterReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientEncounterReportControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/patientEncounterReportController/selectAllBillItems */
  selectAllBillItems(): Observable<void> {
    return this.http.post<void>('/api/patientEncounterReportController/selectAllBillItems', null);
  }
}
