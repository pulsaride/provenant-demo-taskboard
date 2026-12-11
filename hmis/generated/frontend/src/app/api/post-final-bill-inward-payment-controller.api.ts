// Typed client of the REST endpoints that replace the JSF backing bean `postFinalBillInwardPaymentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PostFinalBillInwardPaymentControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/postFinalBillInwardPaymentController/bhtListener */
  bhtListener(): Observable<void> {
    return this.http.post<void>('/api/postFinalBillInwardPaymentController/bhtListener', null);
  }

  /** POST /api/postFinalBillInwardPaymentController/cancelPostFinalPayment */
  cancelPostFinalPayment(): Observable<void> {
    return this.http.post<void>('/api/postFinalBillInwardPaymentController/cancelPostFinalPayment', null);
  }

  /** GET /api/postFinalBillInwardPaymentController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/postFinalBillInwardPaymentController/comment');
  }

  /** GET /api/postFinalBillInwardPaymentController/liveBalanceDue */
  getLiveBalanceDue(): Observable<number> {
    return this.http.get<number>('/api/postFinalBillInwardPaymentController/liveBalanceDue');
  }

  /** POST /api/postFinalBillInwardPaymentController/navigateToPostFinalPayment */
  navigateToPostFinalPayment(): Observable<void> {
    return this.http.post<void>('/api/postFinalBillInwardPaymentController/navigateToPostFinalPayment', null);
  }

  /** GET /api/postFinalBillInwardPaymentController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/postFinalBillInwardPaymentController/paymentMethod');
  }

  /** GET /api/postFinalBillInwardPaymentController/paymentMethods */
  getPaymentMethods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/postFinalBillInwardPaymentController/paymentMethods');
  }

  /** POST /api/postFinalBillInwardPaymentController/updatePaymentData */
  updatePaymentData(body: PaymentMethod): Observable<void> {
    return this.http.post<void>('/api/postFinalBillInwardPaymentController/updatePaymentData', body);
  }
}
