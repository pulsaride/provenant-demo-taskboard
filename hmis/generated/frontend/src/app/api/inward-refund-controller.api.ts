// Typed client of the REST endpoints that replace the JSF backing bean `inwardRefundController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardRefundControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/inwardRefundController/navigateToInwardDepositRefund */
  navigateToInwardDepositRefund(): Observable<void> {
    return this.http.post<void>('/api/inwardRefundController/navigateToInwardDepositRefund', null);
  }

  /** GET /api/inwardRefundController/paymentMethods */
  getPaymentMethods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/inwardRefundController/paymentMethods');
  }
}
