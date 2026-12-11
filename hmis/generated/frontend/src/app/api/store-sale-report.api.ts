// Typed client of the REST endpoints that replace the JSF backing bean `storeSaleReport`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreSaleReportBilledPaymentSummeryView, StoreSaleReportBilledSummeryView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreSaleReportApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeSaleReport/billedPaymentSummery */
  getBilledPaymentSummery(): Observable<StoreSaleReportBilledPaymentSummeryView> {
    return this.http.get<StoreSaleReportBilledPaymentSummeryView>('/api/storeSaleReport/billedPaymentSummery');
  }

  /** GET /api/storeSaleReport/billedSummery */
  getBilledSummery(): Observable<StoreSaleReportBilledSummeryView> {
    return this.http.get<StoreSaleReportBilledSummeryView>('/api/storeSaleReport/billedSummery');
  }

  /** GET /api/storeSaleReport/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/storeSaleReport/fromDate');
  }

  /** GET /api/storeSaleReport/grantCardTotal */
  getGrantCardTotal(): Observable<number> {
    return this.http.get<number>('/api/storeSaleReport/grantCardTotal');
  }

  /** GET /api/storeSaleReport/grantCashTotal */
  getGrantCashTotal(): Observable<number> {
    return this.http.get<number>('/api/storeSaleReport/grantCashTotal');
  }

  /** GET /api/storeSaleReport/grantCreditTotal */
  getGrantCreditTotal(): Observable<number> {
    return this.http.get<number>('/api/storeSaleReport/grantCreditTotal');
  }

  /** GET /api/storeSaleReport/grantDiscount */
  getGrantDiscount(): Observable<number> {
    return this.http.get<number>('/api/storeSaleReport/grantDiscount');
  }

  /** GET /api/storeSaleReport/grantNetTotal */
  getGrantNetTotal(): Observable<number> {
    return this.http.get<number>('/api/storeSaleReport/grantNetTotal');
  }

  /** POST /api/storeSaleReport/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/storeSaleReport/makeNull', null);
  }

  /** GET /api/storeSaleReport/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/storeSaleReport/toDate');
  }
}
