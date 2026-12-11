// Typed client of the REST endpoints that replace the JSF backing bean `inwardPaymentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardPaymentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardPaymentController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/inwardPaymentController/comment');
  }

  /** GET /api/inwardPaymentController/due */
  getDue(): Observable<number> {
    return this.http.get<number>('/api/inwardPaymentController/due');
  }

  /** GET /api/inwardPaymentController/finalBillTotal */
  getFinalBillTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPaymentController/finalBillTotal');
  }

  /** POST /api/inwardPaymentController/navigateToInwardDepositPayment */
  navigateToInwardDepositPayment(): Observable<void> {
    return this.http.post<void>('/api/inwardPaymentController/navigateToInwardDepositPayment', null);
  }

  /** POST /api/inwardPaymentController/navigateToInwardPatientCopayment */
  navigateToInwardPatientCopayment(): Observable<void> {
    return this.http.post<void>('/api/inwardPaymentController/navigateToInwardPatientCopayment', null);
  }

  /** POST /api/inwardPaymentController/navigateToPatientRefund */
  navigateToPatientRefund(): Observable<void> {
    return this.http.post<void>('/api/inwardPaymentController/navigateToPatientRefund', null);
  }

  /** GET /api/inwardPaymentController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardPaymentController/paymentMethod');
  }

  /** GET /api/inwardPaymentController/paymentMethods */
  getPaymentMethods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/inwardPaymentController/paymentMethods');
  }

  /** POST /api/inwardPaymentController/updatePaymentData */
  updatePaymentData(body: PaymentMethod): Observable<void> {
    return this.http.post<void>('/api/inwardPaymentController/updatePaymentData', body);
  }
}
