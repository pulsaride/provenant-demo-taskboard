// Typed client of the REST endpoints that replace the JSF backing bean `serviceSummery`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, ServiceSummeryBillItemsView, ServiceSummeryCreateServiceSummeryLabNewRequest, ServiceSummeryStaffWelfarePaymentBreakdownSummaryView, ServiceSummeryStaffWelfarePaymentBreakdownView, ServiceSummeryStaffWelfarePaymentsView, ServiceSummeryStaffWelfareSummaryView, ServiceSummeryStaffsView, ServiceSummeryString1Value5View } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ServiceSummeryApi {
  private readonly http = inject(HttpClient);

  /** GET /api/serviceSummery/billItems */
  getBillItems(): Observable<ServiceSummeryBillItemsView[]> {
    return this.http.get<ServiceSummeryBillItemsView[]>('/api/serviceSummery/billItems');
  }

  /** POST /api/serviceSummery/createServiceSummeryLabNew */
  createServiceSummeryLabNew(body: ServiceSummeryCreateServiceSummeryLabNewRequest): Observable<void> {
    return this.http.post<void>('/api/serviceSummery/createServiceSummeryLabNew', body);
  }

  /** GET /api/serviceSummery/credit */
  getCredit(): Observable<boolean> {
    return this.http.get<boolean>('/api/serviceSummery/credit');
  }

  /** GET /api/serviceSummery/discountBill */
  getDiscountBill(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/discountBill');
  }

  /** GET /api/serviceSummery/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/serviceSummery/fromDate');
  }

  /** GET /api/serviceSummery/hosFeeDisTotal */
  getHosFeeDisTotal(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/hosFeeDisTotal');
  }

  /** GET /api/serviceSummery/hosFeeGrossValueTotal */
  getHosFeeGrossValueTotal(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/hosFeeGrossValueTotal');
  }

  /** GET /api/serviceSummery/hosFeeMarginTotal */
  getHosFeeMarginTotal(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/hosFeeMarginTotal');
  }

  /** GET /api/serviceSummery/hosFeeTotal */
  getHosFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/hosFeeTotal');
  }

  /** GET /api/serviceSummery/hosFeeTotalC */
  getHosFeeTotalC(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/hosFeeTotalC');
  }

  /** GET /api/serviceSummery/hosFeeTotalGT */
  getHosFeeTotalGT(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/hosFeeTotalGT');
  }

  /** GET /api/serviceSummery/hosFeeTotalR */
  getHosFeeTotalR(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/hosFeeTotalR');
  }

  /** GET /api/serviceSummery/netTotalBill */
  getNetTotalBill(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/netTotalBill');
  }

  /** GET /api/serviceSummery/onlyInwardBills */
  getOnlyInwardBills(): Observable<boolean> {
    return this.http.get<boolean>('/api/serviceSummery/onlyInwardBills');
  }

  /** GET /api/serviceSummery/outSideFeeTotoal */
  getOutSideFeeTotoal(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/outSideFeeTotoal');
  }

  /** GET /api/serviceSummery/outSideFeeTotoalC */
  getOutSideFeeTotoalC(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/outSideFeeTotoalC');
  }

  /** GET /api/serviceSummery/outSideFeeTotoalGT */
  getOutSideFeeTotoalGT(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/outSideFeeTotoalGT');
  }

  /** GET /api/serviceSummery/outSideFeeTotoalR */
  getOutSideFeeTotoalR(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/outSideFeeTotoalR');
  }

  /** GET /api/serviceSummery/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/serviceSummery/paymentMethod');
  }

  /** GET /api/serviceSummery/proFeeTotal */
  getProFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/proFeeTotal');
  }

  /** GET /api/serviceSummery/proFeeTotalC */
  getProFeeTotalC(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/proFeeTotalC');
  }

  /** GET /api/serviceSummery/proFeeTotalGT */
  getProFeeTotalGT(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/proFeeTotalGT');
  }

  /** GET /api/serviceSummery/proFeeTotalR */
  getProFeeTotalR(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/proFeeTotalR');
  }

  /** GET /api/serviceSummery/reagentFeeTotal */
  getReagentFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/reagentFeeTotal');
  }

  /** GET /api/serviceSummery/reagentFeeTotalC */
  getReagentFeeTotalC(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/reagentFeeTotalC');
  }

  /** GET /api/serviceSummery/reagentFeeTotalGT */
  getReagentFeeTotalGT(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/reagentFeeTotalGT');
  }

  /** GET /api/serviceSummery/reagentFeeTotalR */
  getReagentFeeTotalR(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/reagentFeeTotalR');
  }

  /** GET /api/serviceSummery/staffWelfarePaymentBreakdown */
  getStaffWelfarePaymentBreakdown(): Observable<ServiceSummeryStaffWelfarePaymentBreakdownView[]> {
    return this.http.get<ServiceSummeryStaffWelfarePaymentBreakdownView[]>('/api/serviceSummery/staffWelfarePaymentBreakdown');
  }

  /** GET /api/serviceSummery/staffWelfarePaymentBreakdownSummary */
  getStaffWelfarePaymentBreakdownSummary(): Observable<ServiceSummeryStaffWelfarePaymentBreakdownSummaryView[]> {
    return this.http.get<ServiceSummeryStaffWelfarePaymentBreakdownSummaryView[]>('/api/serviceSummery/staffWelfarePaymentBreakdownSummary');
  }

  /** GET /api/serviceSummery/staffWelfarePayments */
  getStaffWelfarePayments(): Observable<ServiceSummeryStaffWelfarePaymentsView[]> {
    return this.http.get<ServiceSummeryStaffWelfarePaymentsView[]>('/api/serviceSummery/staffWelfarePayments');
  }

  /** GET /api/serviceSummery/staffWelfareSummary */
  getStaffWelfareSummary(): Observable<ServiceSummeryStaffWelfareSummaryView[]> {
    return this.http.get<ServiceSummeryStaffWelfareSummaryView[]>('/api/serviceSummery/staffWelfareSummary');
  }

  /** GET /api/serviceSummery/staffs */
  getStaffs(): Observable<ServiceSummeryStaffsView[]> {
    return this.http.get<ServiceSummeryStaffsView[]>('/api/serviceSummery/staffs');
  }

  /** GET /api/serviceSummery/string1Value5 */
  getString1Value5(): Observable<ServiceSummeryString1Value5View[]> {
    return this.http.get<ServiceSummeryString1Value5View[]>('/api/serviceSummery/string1Value5');
  }

  /** GET /api/serviceSummery/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/serviceSummery/toDate');
  }

  /** GET /api/serviceSummery/totalBill */
  getTotalBill(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/totalBill');
  }

  /** GET /api/serviceSummery/value */
  getValue(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/value');
  }

  /** GET /api/serviceSummery/vatFeeTotal */
  getVatFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/serviceSummery/vatFeeTotal');
  }
}
