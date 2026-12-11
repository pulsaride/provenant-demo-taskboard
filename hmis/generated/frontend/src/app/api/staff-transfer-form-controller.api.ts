// Typed client of the REST endpoints that replace the JSF backing bean `staffTransferFormController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffTransferFormControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffTransferFormController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffTransferFormController/fromDate');
  }

  /** GET /api/staffTransferFormController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffTransferFormController/toDate');
  }
}
