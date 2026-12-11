// Typed client of the REST endpoints that replace the JSF backing bean `inwardDepositController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardDepositControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/inwardDepositController/bhtListener */
  bhtListener(): Observable<void> {
    return this.http.post<void>('/api/inwardDepositController/bhtListener', null);
  }

  /** GET /api/inwardDepositController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/inwardDepositController/comment');
  }

  /** GET /api/inwardDepositController/due */
  getDue(): Observable<number> {
    return this.http.get<number>('/api/inwardDepositController/due');
  }

  /** GET /api/inwardDepositController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardDepositController/paymentMethod');
  }

  /** POST /api/inwardDepositController/updatePaymentData */
  updatePaymentData(body: PaymentMethod): Observable<void> {
    return this.http.post<void>('/api/inwardDepositController/updatePaymentData', body);
  }
}
