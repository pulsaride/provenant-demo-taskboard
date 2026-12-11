// Typed client of the REST endpoints that replace the JSF backing bean `admissionReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AdmissionReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/admissionReportController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/admissionReportController/dateBasis');
  }

  /** GET /api/admissionReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/admissionReportController/fromDate');
  }

  /** POST /api/admissionReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/admissionReportController/makeNull', null);
  }

  /** GET /api/admissionReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/admissionReportController/paymentMethod');
  }

  /** GET /api/admissionReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/admissionReportController/toDate');
  }
}
