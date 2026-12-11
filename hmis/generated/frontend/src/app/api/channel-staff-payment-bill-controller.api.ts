// Typed client of the REST endpoints that replace the JSF backing bean `channelStaffPaymentBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ChannelStaffPaymentBillControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/channelStaffPaymentBillController/calculateSessionAllFees */
  calculateSessionAllFees(body: PaymentMethod): Observable<void> {
    return this.http.post<void>('/api/channelStaffPaymentBillController/calculateSessionAllFees', body);
  }

  /** POST /api/channelStaffPaymentBillController/calculateSessionDoneFees */
  calculateSessionDoneFees(body: PaymentMethod): Observable<void> {
    return this.http.post<void>('/api/channelStaffPaymentBillController/calculateSessionDoneFees', body);
  }

  /** POST /api/channelStaffPaymentBillController/calculateSessionDueFees */
  calculateSessionDueFees(body: PaymentMethod): Observable<void> {
    return this.http.post<void>('/api/channelStaffPaymentBillController/calculateSessionDueFees', body);
  }

  /** GET /api/channelStaffPaymentBillController/considerDate */
  getConsiderDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelStaffPaymentBillController/considerDate');
  }

  /** GET /api/channelStaffPaymentBillController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/channelStaffPaymentBillController/fromDate');
  }

  /** POST /api/channelStaffPaymentBillController/newPayment */
  newPayment(): Observable<void> {
    return this.http.post<void>('/api/channelStaffPaymentBillController/newPayment', null);
  }

  /** GET /api/channelStaffPaymentBillController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/channelStaffPaymentBillController/paymentMethod');
  }

  /** POST /api/channelStaffPaymentBillController/settleSessionPaymentBill */
  settleSessionPaymentBill(body: PaymentMethod): Observable<void> {
    return this.http.post<void>('/api/channelStaffPaymentBillController/settleSessionPaymentBill', body);
  }

  /** GET /api/channelStaffPaymentBillController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/channelStaffPaymentBillController/toDate');
  }

  /** GET /api/channelStaffPaymentBillController/totalDue */
  getTotalDue(): Observable<number> {
    return this.http.get<number>('/api/channelStaffPaymentBillController/totalDue');
  }
}
