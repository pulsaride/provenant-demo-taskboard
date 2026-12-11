// Typed client of the REST endpoints that replace the JSF backing bean `bhtPaymentDetailReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BhtPaymentDetailReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bhtPaymentDetailReportController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/bhtPaymentDetailReportController/admissionStatus');
  }

  /** GET /api/bhtPaymentDetailReportController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/bhtPaymentDetailReportController/dateBasis');
  }

  /** GET /api/bhtPaymentDetailReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/bhtPaymentDetailReportController/fromDate');
  }

  /** GET /api/bhtPaymentDetailReportController/grandTotal */
  getGrandTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentDetailReportController/grandTotal');
  }

  /** GET /api/bhtPaymentDetailReportController/grandTotalCcSettlement */
  getGrandTotalCcSettlement(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentDetailReportController/grandTotalCcSettlement');
  }

  /** GET /api/bhtPaymentDetailReportController/grandTotalPayments */
  getGrandTotalPayments(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentDetailReportController/grandTotalPayments');
  }

  /** GET /api/bhtPaymentDetailReportController/grandTotalPostPayments */
  getGrandTotalPostPayments(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentDetailReportController/grandTotalPostPayments');
  }

  /** POST /api/bhtPaymentDetailReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/bhtPaymentDetailReportController/makeNull', null);
  }

  /** GET /api/bhtPaymentDetailReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/bhtPaymentDetailReportController/paymentMethod');
  }

  /** GET /api/bhtPaymentDetailReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/bhtPaymentDetailReportController/toDate');
  }

  /** GET /api/bhtPaymentDetailReportController/transactionType */
  getTransactionType(): Observable<string> {
    return this.http.get<string>('/api/bhtPaymentDetailReportController/transactionType');
  }

  /** GET /api/bhtPaymentDetailReportController/usedDepositMethods */
  getUsedDepositMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/bhtPaymentDetailReportController/usedDepositMethods');
  }

  /** GET /api/bhtPaymentDetailReportController/usedPaymentMethods */
  getUsedPaymentMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/bhtPaymentDetailReportController/usedPaymentMethods');
  }

  /** GET /api/bhtPaymentDetailReportController/usedPostPaymentMethods */
  getUsedPostPaymentMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/bhtPaymentDetailReportController/usedPostPaymentMethods');
  }
}
