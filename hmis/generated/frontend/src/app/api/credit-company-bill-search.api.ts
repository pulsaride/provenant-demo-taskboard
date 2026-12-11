// Typed client of the REST endpoints that replace the JSF backing bean `creditCompanyBillSearch`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreditCompanyBillSearchCancelCreditCompanyPaymentBillRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CreditCompanyBillSearchApi {
  private readonly http = inject(HttpClient);

  /** POST /api/creditCompanyBillSearch/cancelBill */
  cancelBill(body: string): Observable<void> {
    return this.http.post<void>('/api/creditCompanyBillSearch/cancelBill', body);
  }

  /** POST /api/creditCompanyBillSearch/cancelCreditCompanyPaymentBill */
  cancelCreditCompanyPaymentBill(body: CreditCompanyBillSearchCancelCreditCompanyPaymentBillRequest): Observable<void> {
    return this.http.post<void>('/api/creditCompanyBillSearch/cancelCreditCompanyPaymentBill', body);
  }

  /** GET /api/creditCompanyBillSearch/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/creditCompanyBillSearch/comment');
  }

  /** GET /api/creditCompanyBillSearch/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/creditCompanyBillSearch/paymentMethod');
  }
}
