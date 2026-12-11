// Typed client of the REST endpoints that replace the JSF backing bean `opdTokenController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OpdTokenControllerFillOpdTokensRequest, OpdTokenControllerNavigateToNewOpdBillForCashierRequest, OpdTokenControllerNavigateToNewOpdBillForCashierTabViewRequest, OpdTokenControllerNavigateToSettleOpdPreBillRequest, OpdTokenControllerToggleCalledStatusRequest, OpdTokenControllerToggleCompletedStatusRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdTokenControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/opdTokenController/fillOpdTokens */
  fillOpdTokens(body: OpdTokenControllerFillOpdTokensRequest): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/fillOpdTokens', body);
  }

  /** POST /api/opdTokenController/fillOpdTokensCompleted */
  fillOpdTokensCompleted(): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/fillOpdTokensCompleted', null);
  }

  /** POST /api/opdTokenController/navigateToCreateNewOpdToken */
  navigateToCreateNewOpdToken(): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/navigateToCreateNewOpdToken', null);
  }

  /** POST /api/opdTokenController/navigateToManageOpdTokens */
  navigateToManageOpdTokens(): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/navigateToManageOpdTokens', null);
  }

  /** POST /api/opdTokenController/navigateToManageOpdTokensCalled */
  navigateToManageOpdTokensCalled(): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/navigateToManageOpdTokensCalled', null);
  }

  /** POST /api/opdTokenController/navigateToManageOpdTokensCompleted */
  navigateToManageOpdTokensCompleted(): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/navigateToManageOpdTokensCompleted', null);
  }

  /** POST /api/opdTokenController/navigateToManageOpdTokensWaiting */
  navigateToManageOpdTokensWaiting(): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/navigateToManageOpdTokensWaiting', null);
  }

  /** POST /api/opdTokenController/navigateToNewOpdBillForCashier */
  navigateToNewOpdBillForCashier(body: OpdTokenControllerNavigateToNewOpdBillForCashierRequest): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/navigateToNewOpdBillForCashier', body);
  }

  /** POST /api/opdTokenController/navigateToNewOpdBillForCashierTabView */
  navigateToNewOpdBillForCashierTabView(body: OpdTokenControllerNavigateToNewOpdBillForCashierTabViewRequest): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/navigateToNewOpdBillForCashierTabView', body);
  }

  /** POST /api/opdTokenController/navigateToSettleOpdPreBill */
  navigateToSettleOpdPreBill(body: OpdTokenControllerNavigateToSettleOpdPreBillRequest): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/navigateToSettleOpdPreBill', body);
  }

  /** POST /api/opdTokenController/recallToken */
  recallToken(): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/recallToken', null);
  }

  /** POST /api/opdTokenController/reverseCompleteTokenService */
  reverseCompleteTokenService(): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/reverseCompleteTokenService', null);
  }

  /** POST /api/opdTokenController/toggleCalledStatus */
  toggleCalledStatus(body: OpdTokenControllerToggleCalledStatusRequest): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/toggleCalledStatus', body);
  }

  /** POST /api/opdTokenController/toggleCompletedStatus */
  toggleCompletedStatus(body: OpdTokenControllerToggleCompletedStatusRequest): Observable<void> {
    return this.http.post<void>('/api/opdTokenController/toggleCompletedStatus', body);
  }
}
