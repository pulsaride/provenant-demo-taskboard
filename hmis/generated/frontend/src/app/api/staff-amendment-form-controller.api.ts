// Typed client of the REST endpoints that replace the JSF backing bean `staffAmendmentFormController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffAmendmentFormControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffAmendmentFormController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffAmendmentFormController/fromDate');
  }

  /** GET /api/staffAmendmentFormController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffAmendmentFormController/toDate');
  }

  /** GET /api/staffAmendmentFormController/toShifts */
  getToShifts(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/staffAmendmentFormController/toShifts');
  }
}
