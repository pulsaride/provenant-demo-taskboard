// Typed client of the REST endpoints that replace the JSF backing bean `cardPaymentReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillTypeAtomic, CardPaymentReportControllerRowsView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CardPaymentReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/cardPaymentReportController/billTypeAtomic */
  getBillTypeAtomic(): Observable<BillTypeAtomic> {
    return this.http.get<BillTypeAtomic>('/api/cardPaymentReportController/billTypeAtomic');
  }

  /** GET /api/cardPaymentReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/cardPaymentReportController/fromDate');
  }

  /** POST /api/cardPaymentReportController/navigateToCardPaymentReport */
  navigateToCardPaymentReport(): Observable<void> {
    return this.http.post<void>('/api/cardPaymentReportController/navigateToCardPaymentReport', null);
  }

  /** GET /api/cardPaymentReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/cardPaymentReportController/paymentMethod');
  }

  /** GET /api/cardPaymentReportController/rows */
  getRows(): Observable<CardPaymentReportControllerRowsView[]> {
    return this.http.get<CardPaymentReportControllerRowsView[]>('/api/cardPaymentReportController/rows');
  }

  /** GET /api/cardPaymentReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/cardPaymentReportController/toDate');
  }

  /** GET /api/cardPaymentReportController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/cardPaymentReportController/total');
  }
}
