// Typed client of the REST endpoints that replace the JSF backing bean `staffLoanController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffLoanControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffLoanController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffLoanController/fromDate');
  }

  /** POST /api/staffLoanController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/staffLoanController/makeNull', null);
  }
}
