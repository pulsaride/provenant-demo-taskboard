// Typed client of the REST endpoints that replace the JSF backing bean `bhtDepositDetailReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BhtDepositDetailReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bhtDepositDetailReportController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/bhtDepositDetailReportController/admissionStatus');
  }

  /** GET /api/bhtDepositDetailReportController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/bhtDepositDetailReportController/dateBasis');
  }

  /** GET /api/bhtDepositDetailReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/bhtDepositDetailReportController/fromDate');
  }

  /** GET /api/bhtDepositDetailReportController/grandTotal */
  getGrandTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtDepositDetailReportController/grandTotal');
  }

  /** POST /api/bhtDepositDetailReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/bhtDepositDetailReportController/makeNull', null);
  }

  /** GET /api/bhtDepositDetailReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/bhtDepositDetailReportController/paymentMethod');
  }

  /** GET /api/bhtDepositDetailReportController/processedAt */
  getProcessedAt(): Observable<string> {
    return this.http.get<string>('/api/bhtDepositDetailReportController/processedAt');
  }

  /** GET /api/bhtDepositDetailReportController/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/bhtDepositDetailReportController/reportType');
  }

  /** GET /api/bhtDepositDetailReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/bhtDepositDetailReportController/toDate');
  }

  /** GET /api/bhtDepositDetailReportController/usedPaymentMethods */
  getUsedPaymentMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/bhtDepositDetailReportController/usedPaymentMethods');
  }
}
