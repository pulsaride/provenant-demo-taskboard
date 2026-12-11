// Typed client of the REST endpoints that replace the JSF backing bean `opdPreSettleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OpdPreSettleControllerCalculateDiscountRequest, OpdPreSettleControllerPreBillView, OpdPreSettleControllerSettleRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdPreSettleControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/opdPreSettleController/calculateDiscount */
  calculateDiscount(body: OpdPreSettleControllerCalculateDiscountRequest): Observable<void> {
    return this.http.post<void>('/api/opdPreSettleController/calculateDiscount', body);
  }

  /** GET /api/opdPreSettleController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/opdPreSettleController/cashPaid');
  }

  /** POST /api/opdPreSettleController/navigateToScanBills */
  navigateToScanBills(): Observable<void> {
    return this.http.post<void>('/api/opdPreSettleController/navigateToScanBills', null);
  }

  /** POST /api/opdPreSettleController/navigateToSettleOpdPreBills */
  navigateToSettleOpdPreBills(): Observable<void> {
    return this.http.post<void>('/api/opdPreSettleController/navigateToSettleOpdPreBills', null);
  }

  /** GET /api/opdPreSettleController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/opdPreSettleController/paymentMethod');
  }

  /** GET /api/opdPreSettleController/preBill */
  getPreBill(): Observable<OpdPreSettleControllerPreBillView> {
    return this.http.get<OpdPreSettleControllerPreBillView>('/api/opdPreSettleController/preBill');
  }

  /** POST /api/opdPreSettleController/settle */
  settle(body: OpdPreSettleControllerSettleRequest): Observable<void> {
    return this.http.post<void>('/api/opdPreSettleController/settle', body);
  }
}
