// Typed client of the REST endpoints that replace the JSF backing bean `mdInwardReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MdInwardReportControllerListBhtFinalBillsRequest, MdInwardReportControllerListInwardPaymentBillRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MdInwardReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/mdInwardReportController/billedAgentValue */
  getBilledAgentValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/billedAgentValue');
  }

  /** GET /api/mdInwardReportController/billedCashValue */
  getBilledCashValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/billedCashValue');
  }

  /** GET /api/mdInwardReportController/billedChequeValue */
  getBilledChequeValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/billedChequeValue');
  }

  /** GET /api/mdInwardReportController/billedCreditCardValue */
  getBilledCreditCardValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/billedCreditCardValue');
  }

  /** GET /api/mdInwardReportController/billedCreditValue */
  getBilledCreditValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/billedCreditValue');
  }

  /** GET /api/mdInwardReportController/billedSlipValue */
  getBilledSlipValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/billedSlipValue');
  }

  /** GET /api/mdInwardReportController/cancelledAgentValue */
  getCancelledAgentValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/cancelledAgentValue');
  }

  /** GET /api/mdInwardReportController/cancelledCashValue */
  getCancelledCashValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/cancelledCashValue');
  }

  /** GET /api/mdInwardReportController/cancelledChequeValue */
  getCancelledChequeValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/cancelledChequeValue');
  }

  /** GET /api/mdInwardReportController/cancelledCreditCardValue */
  getCancelledCreditCardValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/cancelledCreditCardValue');
  }

  /** GET /api/mdInwardReportController/cancelledCreditValue */
  getCancelledCreditValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/cancelledCreditValue');
  }

  /** GET /api/mdInwardReportController/cancelledSlipValue */
  getCancelledSlipValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/cancelledSlipValue');
  }

  /** GET /api/mdInwardReportController/cancelledTotal */
  getCancelledTotal(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/cancelledTotal');
  }

  /** GET /api/mdInwardReportController/completePaymentsTotal */
  getCompletePaymentsTotal(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/completePaymentsTotal');
  }

  /** GET /api/mdInwardReportController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/mdInwardReportController/dateBasis');
  }

  /** GET /api/mdInwardReportController/dateFilterType */
  getDateFilterType(): Observable<string> {
    return this.http.get<string>('/api/mdInwardReportController/dateFilterType');
  }

  /** GET /api/mdInwardReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/mdInwardReportController/fromDate');
  }

  /** GET /api/mdInwardReportController/grantTotal */
  getGrantTotal(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/grantTotal');
  }

  /** POST /api/mdInwardReportController/listBhtFinalBills */
  listBhtFinalBills(body: MdInwardReportControllerListBhtFinalBillsRequest): Observable<void> {
    return this.http.post<void>('/api/mdInwardReportController/listBhtFinalBills', body);
  }

  /** POST /api/mdInwardReportController/listInwardPaymentBill */
  listInwardPaymentBill(body: MdInwardReportControllerListInwardPaymentBillRequest): Observable<void> {
    return this.http.post<void>('/api/mdInwardReportController/listInwardPaymentBill', body);
  }

  /** POST /api/mdInwardReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/mdInwardReportController/makeNull', null);
  }

  /** GET /api/mdInwardReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/mdInwardReportController/paymentMethod');
  }

  /** GET /api/mdInwardReportController/paymentMethods */
  getPaymentMethods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/mdInwardReportController/paymentMethods');
  }

  /** GET /api/mdInwardReportController/refundTotal */
  getRefundTotal(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/refundTotal');
  }

  /** GET /api/mdInwardReportController/showCategory */
  getShowCategory(): Observable<boolean> {
    return this.http.get<boolean>('/api/mdInwardReportController/showCategory');
  }

  /** GET /api/mdInwardReportController/showCreatedDate */
  getShowCreatedDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/mdInwardReportController/showCreatedDate');
  }

  /** GET /api/mdInwardReportController/showDepartment */
  getShowDepartment(): Observable<boolean> {
    return this.http.get<boolean>('/api/mdInwardReportController/showDepartment');
  }

  /** GET /api/mdInwardReportController/showDischargeDate */
  getShowDischargeDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/mdInwardReportController/showDischargeDate');
  }

  /** GET /api/mdInwardReportController/showServiceDate */
  getShowServiceDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/mdInwardReportController/showServiceDate');
  }

  /** GET /api/mdInwardReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/mdInwardReportController/toDate');
  }

  /** GET /api/mdInwardReportController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/total');
  }

  /** GET /api/mdInwardReportController/totalValue */
  getTotalValue(): Observable<number> {
    return this.http.get<number>('/api/mdInwardReportController/totalValue');
  }
}
