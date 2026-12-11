// Typed client of the REST endpoints that replace the JSF backing bean `paymentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentControllerListAllChequesRequest, PaymentControllerListChequesRealizedRequest, PaymentControllerListChequesToMarkAsRealizedRequest, PaymentControllerListChequesToPayRequest, PaymentControllerNavigateToPaySelectedChequesRequest, PaymentControllerSettlePayChequesRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PaymentControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/paymentController/addMissingPaymentDates */
  addMissingPaymentDates(): Observable<void> {
    return this.http.post<void>('/api/paymentController/addMissingPaymentDates', null);
  }

  /** GET /api/paymentController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/paymentController/fromDate');
  }

  /** POST /api/paymentController/listAllCheques */
  listAllCheques(body: PaymentControllerListAllChequesRequest): Observable<void> {
    return this.http.post<void>('/api/paymentController/listAllCheques', body);
  }

  /** POST /api/paymentController/listChequesRealized */
  listChequesRealized(body: PaymentControllerListChequesRealizedRequest): Observable<void> {
    return this.http.post<void>('/api/paymentController/listChequesRealized', body);
  }

  /** POST /api/paymentController/listChequesToMarkAsRealized */
  listChequesToMarkAsRealized(body: PaymentControllerListChequesToMarkAsRealizedRequest): Observable<void> {
    return this.http.post<void>('/api/paymentController/listChequesToMarkAsRealized', body);
  }

  /** POST /api/paymentController/listChequesToPay */
  listChequesToPay(body: PaymentControllerListChequesToPayRequest): Observable<void> {
    return this.http.post<void>('/api/paymentController/listChequesToPay', body);
  }

  /** POST /api/paymentController/navigateToMarkChequesAsCleared */
  navigateToMarkChequesAsCleared(): Observable<void> {
    return this.http.post<void>('/api/paymentController/navigateToMarkChequesAsCleared', null);
  }

  /** POST /api/paymentController/navigateToPayCheques */
  navigateToPayCheques(): Observable<void> {
    return this.http.post<void>('/api/paymentController/navigateToPayCheques', null);
  }

  /** POST /api/paymentController/navigateToPaySelectedCheques */
  navigateToPaySelectedCheques(body: PaymentControllerNavigateToPaySelectedChequesRequest): Observable<void> {
    return this.http.post<void>('/api/paymentController/navigateToPaySelectedCheques', body);
  }

  /** POST /api/paymentController/settlePayCheques */
  settlePayCheques(body: PaymentControllerSettlePayChequesRequest): Observable<void> {
    return this.http.post<void>('/api/paymentController/settlePayCheques', body);
  }

  /** GET /api/paymentController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/paymentController/toDate');
  }

  /** GET /api/paymentController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/paymentController/total');
  }
}
