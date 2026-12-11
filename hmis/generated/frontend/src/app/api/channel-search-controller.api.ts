// Typed client of the REST endpoints that replace the JSF backing bean `channelSearchController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChannelSearchControllerCancelPaymentBillRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ChannelSearchControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/channelSearchController/cancelPaymentBill */
  cancelPaymentBill(body: ChannelSearchControllerCancelPaymentBillRequest): Observable<void> {
    return this.http.post<void>('/api/channelSearchController/cancelPaymentBill', body);
  }

  /** GET /api/channelSearchController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/channelSearchController/comment');
  }

  /** GET /api/channelSearchController/date */
  getDate(): Observable<string> {
    return this.http.get<string>('/api/channelSearchController/date');
  }

  /** GET /api/channelSearchController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/channelSearchController/fromDate');
  }

  /** POST /api/channelSearchController/navigateTocancelPaymentBill */
  navigateTocancelPaymentBill(): Observable<void> {
    return this.http.post<void>('/api/channelSearchController/navigateTocancelPaymentBill', null);
  }

  /** GET /api/channelSearchController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/channelSearchController/paymentMethod');
  }

  /** GET /api/channelSearchController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/channelSearchController/toDate');
  }

  /** GET /api/channelSearchController/txtSearch */
  getTxtSearch(): Observable<string> {
    return this.http.get<string>('/api/channelSearchController/txtSearch');
  }
}
