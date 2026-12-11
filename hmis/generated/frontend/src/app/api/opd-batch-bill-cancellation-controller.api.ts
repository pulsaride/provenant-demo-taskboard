// Typed client of the REST endpoints that replace the JSF backing bean `opdBatchBillCancellationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OpdBatchBillCancellationControllerBatchBillView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdBatchBillCancellationControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/opdBatchBillCancellationController/batchBill */
  getBatchBill(): Observable<OpdBatchBillCancellationControllerBatchBillView> {
    return this.http.get<OpdBatchBillCancellationControllerBatchBillView>('/api/opdBatchBillCancellationController/batchBill');
  }

  /** GET /api/opdBatchBillCancellationController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/opdBatchBillCancellationController/comment');
  }

  /** POST /api/opdBatchBillCancellationController/navigateToCancelOpdBatchBill */
  navigateToCancelOpdBatchBill(): Observable<void> {
    return this.http.post<void>('/api/opdBatchBillCancellationController/navigateToCancelOpdBatchBill', null);
  }

  /** GET /api/opdBatchBillCancellationController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/opdBatchBillCancellationController/paymentMethod');
  }
}
