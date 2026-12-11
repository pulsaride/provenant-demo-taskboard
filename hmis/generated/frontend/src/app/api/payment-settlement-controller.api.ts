// Typed client of the REST endpoints that replace the JSF backing bean `paymentSettlementController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentSettlementControllerLoadPendingRequest, PaymentSettlementControllerPrepareNewSettlementRequest, PaymentSettlementControllerSettleSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PaymentSettlementControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/paymentSettlementController/availableDepartments */
  getAvailableDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/paymentSettlementController/availableDepartments');
  }

  /** GET /api/paymentSettlementController/comments */
  getComments(): Observable<string> {
    return this.http.get<string>('/api/paymentSettlementController/comments');
  }

  /** GET /api/paymentSettlementController/lastSettledTotal */
  getLastSettledTotal(): Observable<number> {
    return this.http.get<number>('/api/paymentSettlementController/lastSettledTotal');
  }

  /** POST /api/paymentSettlementController/loadPending */
  loadPending(body: PaymentSettlementControllerLoadPendingRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSettlementController/loadPending', body);
  }

  /** POST /api/paymentSettlementController/navigateToSettleNonCash */
  navigateToSettleNonCash(): Observable<void> {
    return this.http.post<void>('/api/paymentSettlementController/navigateToSettleNonCash', null);
  }

  /** POST /api/paymentSettlementController/prepareNewSettlement */
  prepareNewSettlement(body: PaymentSettlementControllerPrepareNewSettlementRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSettlementController/prepareNewSettlement', body);
  }

  /** GET /api/paymentSettlementController/referenceNumber */
  getReferenceNumber(): Observable<string> {
    return this.http.get<string>('/api/paymentSettlementController/referenceNumber');
  }

  /** GET /api/paymentSettlementController/selectedTotal */
  getSelectedTotal(): Observable<number> {
    return this.http.get<number>('/api/paymentSettlementController/selectedTotal');
  }

  /** POST /api/paymentSettlementController/settleSelected */
  settleSelected(body: PaymentSettlementControllerSettleSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/paymentSettlementController/settleSelected', body);
  }
}
