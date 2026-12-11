// Typed client of the REST endpoints that replace the JSF backing bean `opdBillCancellationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OpdBillCancellationControllerBillItemsView, OpdBillCancellationControllerBillView, OpdBillCancellationControllerCancelOpdBillRequest, OpdBillCancellationControllerOnPaymentMethodChangeRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdBillCancellationControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/opdBillCancellationController/bill */
  getBill(): Observable<OpdBillCancellationControllerBillView> {
    return this.http.get<OpdBillCancellationControllerBillView>('/api/opdBillCancellationController/bill');
  }

  /** GET /api/opdBillCancellationController/billItems */
  getBillItems(): Observable<OpdBillCancellationControllerBillItemsView[]> {
    return this.http.get<OpdBillCancellationControllerBillItemsView[]>('/api/opdBillCancellationController/billItems');
  }

  /** POST /api/opdBillCancellationController/cancelOpdBill */
  cancelOpdBill(body: OpdBillCancellationControllerCancelOpdBillRequest): Observable<void> {
    return this.http.post<void>('/api/opdBillCancellationController/cancelOpdBill', body);
  }

  /** GET /api/opdBillCancellationController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/opdBillCancellationController/comment');
  }

  /** POST /api/opdBillCancellationController/navigateToCancelBillView */
  navigateToCancelBillView(): Observable<void> {
    return this.http.post<void>('/api/opdBillCancellationController/navigateToCancelBillView', null);
  }

  /** POST /api/opdBillCancellationController/onPaymentMethodChange */
  onPaymentMethodChange(body: OpdBillCancellationControllerOnPaymentMethodChangeRequest): Observable<void> {
    return this.http.post<void>('/api/opdBillCancellationController/onPaymentMethodChange', body);
  }

  /** GET /api/opdBillCancellationController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/opdBillCancellationController/paymentMethod');
  }
}
