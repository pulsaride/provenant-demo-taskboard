// Typed client of the REST endpoints that replace the JSF backing bean `collectingCentrePaymentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CollectingCentrePaymentControllerSelectedCCpaymentBillsView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CollectingCentrePaymentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/collectingCentrePaymentController/billNumber */
  getBillNumber(): Observable<string> {
    return this.http.get<string>('/api/collectingCentrePaymentController/billNumber');
  }

  /** POST /api/collectingCentrePaymentController/cancelPaymentBill */
  cancelPaymentBill(body: string): Observable<void> {
    return this.http.post<void>('/api/collectingCentrePaymentController/cancelPaymentBill', body);
  }

  /** GET /api/collectingCentrePaymentController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/collectingCentrePaymentController/comment');
  }

  /** GET /api/collectingCentrePaymentController/duePaymentAmount */
  getDuePaymentAmount(): Observable<number> {
    return this.http.get<number>('/api/collectingCentrePaymentController/duePaymentAmount');
  }

  /** GET /api/collectingCentrePaymentController/finalEndingBalanseInCC */
  getFinalEndingBalanseInCC(): Observable<number> {
    return this.http.get<number>('/api/collectingCentrePaymentController/finalEndingBalanseInCC');
  }

  /** GET /api/collectingCentrePaymentController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/collectingCentrePaymentController/fromDate');
  }

  /** POST /api/collectingCentrePaymentController/navigateToCCPayment */
  navigateToCCPayment(): Observable<void> {
    return this.http.post<void>('/api/collectingCentrePaymentController/navigateToCCPayment', null);
  }

  /** POST /api/collectingCentrePaymentController/navigateToCancelCCPaymentBill */
  navigateToCancelCCPaymentBill(): Observable<void> {
    return this.http.post<void>('/api/collectingCentrePaymentController/navigateToCancelCCPaymentBill', null);
  }

  /** POST /api/collectingCentrePaymentController/navigateToSearchCCPaymentBills */
  navigateToSearchCCPaymentBills(): Observable<void> {
    return this.http.post<void>('/api/collectingCentrePaymentController/navigateToSearchCCPaymentBills', null);
  }

  /** GET /api/collectingCentrePaymentController/payingBalanceAcodingToCCBalabce */
  getPayingBalanceAcodingToCCBalabce(): Observable<number> {
    return this.http.get<number>('/api/collectingCentrePaymentController/payingBalanceAcodingToCCBalabce');
  }

  /** GET /api/collectingCentrePaymentController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/collectingCentrePaymentController/paymentMethod');
  }

  /** GET /api/collectingCentrePaymentController/periodCCBillCCFeeTotal */
  getPeriodCCBillCCFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/collectingCentrePaymentController/periodCCBillCCFeeTotal');
  }

  /** GET /api/collectingCentrePaymentController/periodCCBillHospitalTotal */
  getPeriodCCBillHospitalTotal(): Observable<number> {
    return this.http.get<number>('/api/collectingCentrePaymentController/periodCCBillHospitalTotal');
  }

  /** GET /api/collectingCentrePaymentController/periodPaidAmount */
  getPeriodPaidAmount(): Observable<number> {
    return this.http.get<number>('/api/collectingCentrePaymentController/periodPaidAmount');
  }

  /** GET /api/collectingCentrePaymentController/selectedCCpaymentBills */
  getSelectedCCpaymentBills(): Observable<CollectingCentrePaymentControllerSelectedCCpaymentBillsView[]> {
    return this.http.get<CollectingCentrePaymentControllerSelectedCCpaymentBillsView[]>('/api/collectingCentrePaymentController/selectedCCpaymentBills');
  }

  /** GET /api/collectingCentrePaymentController/startingBalanseInCC */
  getStartingBalanseInCC(): Observable<number> {
    return this.http.get<number>('/api/collectingCentrePaymentController/startingBalanseInCC');
  }

  /** GET /api/collectingCentrePaymentController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/collectingCentrePaymentController/toDate');
  }

  /** GET /api/collectingCentrePaymentController/totalCCAmount */
  getTotalCCAmount(): Observable<number> {
    return this.http.get<number>('/api/collectingCentrePaymentController/totalCCAmount');
  }

  /** GET /api/collectingCentrePaymentController/totalCCReceiveAmount */
  getTotalCCReceiveAmount(): Observable<number> {
    return this.http.get<number>('/api/collectingCentrePaymentController/totalCCReceiveAmount');
  }
}
