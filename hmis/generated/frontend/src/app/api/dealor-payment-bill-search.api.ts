// Typed client of the REST endpoints that replace the JSF backing bean `dealorPaymentBillSearch`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DealorPaymentBillSearchCancelBillRequest, DealorPaymentBillSearchReturnBillRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DealorPaymentBillSearchApi {
  private readonly http = inject(HttpClient);

  /** POST /api/dealorPaymentBillSearch/approve */
  approve(): Observable<void> {
    return this.http.post<void>('/api/dealorPaymentBillSearch/approve', null);
  }

  /** POST /api/dealorPaymentBillSearch/cancelBill */
  cancelBill(body: DealorPaymentBillSearchCancelBillRequest): Observable<void> {
    return this.http.post<void>('/api/dealorPaymentBillSearch/cancelBill', body);
  }

  /** GET /api/dealorPaymentBillSearch/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/dealorPaymentBillSearch/comment');
  }

  /** POST /api/dealorPaymentBillSearch/returnBill */
  returnBill(body: DealorPaymentBillSearchReturnBillRequest): Observable<void> {
    return this.http.post<void>('/api/dealorPaymentBillSearch/returnBill', body);
  }
}
