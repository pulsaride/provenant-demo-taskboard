// Typed client of the REST endpoints that replace the JSF backing bean `paymentItemController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentItemControllerDeleteRequest, PaymentItemControllerPrepareAddRequest, PaymentItemControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PaymentItemControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/paymentItemController/delete */
  delete(body: PaymentItemControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/paymentItemController/delete', body);
  }

  /** POST /api/paymentItemController/navigateToManagePaymentItems */
  navigateToManagePaymentItems(): Observable<void> {
    return this.http.post<void>('/api/paymentItemController/navigateToManagePaymentItems', null);
  }

  /** POST /api/paymentItemController/prepareAdd */
  prepareAdd(body: PaymentItemControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/paymentItemController/prepareAdd', body);
  }

  /** POST /api/paymentItemController/saveSelected */
  saveSelected(body: PaymentItemControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/paymentItemController/saveSelected', body);
  }
}
