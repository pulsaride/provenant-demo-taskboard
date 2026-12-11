// Typed client of the REST endpoints that replace the JSF backing bean `mdReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MdReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/mdReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/mdReportController/fromDate');
  }

  /** POST /api/mdReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/mdReportController/makeNull', null);
  }

  /** GET /api/mdReportController/paymentMethods */
  getPaymentMethods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/mdReportController/paymentMethods');
  }

  /** GET /api/mdReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/mdReportController/toDate');
  }
}
