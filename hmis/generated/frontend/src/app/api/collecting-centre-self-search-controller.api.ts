// Typed client of the REST endpoints that replace the JSF backing bean `collectingCentreSelfSearchController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CollectingCentreBillingType, CollectingCentreSelfSearchControllerSearchKeywordView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CollectingCentreSelfSearchControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/collectingCentreSelfSearchController/cancelBill */
  cancelBill(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfSearchController/cancelBill', null);
  }

  /** GET /api/collectingCentreSelfSearchController/ccBillingType */
  getCcBillingType(): Observable<CollectingCentreBillingType> {
    return this.http.get<CollectingCentreBillingType>('/api/collectingCentreSelfSearchController/ccBillingType');
  }

  /** GET /api/collectingCentreSelfSearchController/ccBillingTypes */
  getCcBillingTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/collectingCentreSelfSearchController/ccBillingTypes');
  }

  /** GET /api/collectingCentreSelfSearchController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/collectingCentreSelfSearchController/fromDate');
  }

  /** POST /api/collectingCentreSelfSearchController/navigateBackToSearchBills */
  navigateBackToSearchBills(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfSearchController/navigateBackToSearchBills', null);
  }

  /** POST /api/collectingCentreSelfSearchController/navigateToCancelBill */
  navigateToCancelBill(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfSearchController/navigateToCancelBill', null);
  }

  /** POST /api/collectingCentreSelfSearchController/navigateToOriginalBillPrint */
  navigateToOriginalBillPrint(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfSearchController/navigateToOriginalBillPrint', null);
  }

  /** POST /api/collectingCentreSelfSearchController/navigateToRefundBill */
  navigateToRefundBill(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfSearchController/navigateToRefundBill', null);
  }

  /** POST /api/collectingCentreSelfSearchController/navigateToSearchBills */
  navigateToSearchBills(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfSearchController/navigateToSearchBills', null);
  }

  /** POST /api/collectingCentreSelfSearchController/refundBill */
  refundBill(): Observable<void> {
    return this.http.post<void>('/api/collectingCentreSelfSearchController/refundBill', null);
  }

  /** GET /api/collectingCentreSelfSearchController/searchKeyword */
  getSearchKeyword(): Observable<CollectingCentreSelfSearchControllerSearchKeywordView> {
    return this.http.get<CollectingCentreSelfSearchControllerSearchKeywordView>('/api/collectingCentreSelfSearchController/searchKeyword');
  }

  /** GET /api/collectingCentreSelfSearchController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/collectingCentreSelfSearchController/toDate');
  }
}
