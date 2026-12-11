// Typed client of the REST endpoints that replace the JSF backing bean `channelReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChannelReportControllerCalCashierDataRequest, ChannelReportControllerChannelSummaryView, ChannelReportControllerCreateChannelDoctorPaymentTableRequest, ChannelReportControllerCreateUnpaidDoctorVoucherRequest, ChannelReportControllerSummaryAbsentPatientsView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ChannelReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/channelReportController/billedTotalFee */
  getBilledTotalFee(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/billedTotalFee');
  }

  /** POST /api/channelReportController/calCashierData */
  calCashierData(body: ChannelReportControllerCalCashierDataRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportController/calCashierData', body);
  }

  /** GET /api/channelReportController/channelSummary */
  getChannelSummary(): Observable<ChannelReportControllerChannelSummaryView[]> {
    return this.http.get<ChannelReportControllerChannelSummaryView[]>('/api/channelReportController/channelSummary');
  }

  /** POST /api/channelReportController/createAgentHistoryTable */
  createAgentHistoryTable(): Observable<void> {
    return this.http.post<void>('/api/channelReportController/createAgentHistoryTable', null);
  }

  /** POST /api/channelReportController/createChannelCashierSummeryTable */
  createChannelCashierSummeryTable(): Observable<void> {
    return this.http.post<void>('/api/channelReportController/createChannelCashierSummeryTable', null);
  }

  /** POST /api/channelReportController/createChannelDoctorPaymentTable */
  createChannelDoctorPaymentTable(body: ChannelReportControllerCreateChannelDoctorPaymentTableRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportController/createChannelDoctorPaymentTable', body);
  }

  /** POST /api/channelReportController/createUnpaidDoctorVoucher */
  createUnpaidDoctorVoucher(body: ChannelReportControllerCreateUnpaidDoctorVoucherRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportController/createUnpaidDoctorVoucher', body);
  }

  /** GET /api/channelReportController/doctorFeeTotal */
  getDoctorFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/doctorFeeTotal');
  }

  /** POST /api/channelReportController/fillDoctorView */
  fillDoctorView(): Observable<void> {
    return this.http.post<void>('/api/channelReportController/fillDoctorView', null);
  }

  /** POST /api/channelReportController/fillNurseView */
  fillNurseView(): Observable<void> {
    return this.http.post<void>('/api/channelReportController/fillNurseView', null);
  }

  /** GET /api/channelReportController/finalAgentTot */
  getFinalAgentTot(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/finalAgentTot');
  }

  /** GET /api/channelReportController/finalCardTot */
  getFinalCardTot(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/finalCardTot');
  }

  /** GET /api/channelReportController/finalCashTot */
  getFinalCashTot(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/finalCashTot');
  }

  /** GET /api/channelReportController/finalChequeTot */
  getFinalChequeTot(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/finalChequeTot');
  }

  /** GET /api/channelReportController/finalSlipTot */
  getFinalSlipTot(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/finalSlipTot');
  }

  /** GET /api/channelReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/channelReportController/fromDate');
  }

  /** GET /api/channelReportController/grantNetTotal */
  getGrantNetTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/grantNetTotal');
  }

  /** GET /api/channelReportController/grantTotalBilled */
  getGrantTotalBilled(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/grantTotalBilled');
  }

  /** GET /api/channelReportController/grantTotalCancel */
  getGrantTotalCancel(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/grantTotalCancel');
  }

  /** GET /api/channelReportController/grantTotalRefund */
  getGrantTotalRefund(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/grantTotalRefund');
  }

  /** POST /api/channelReportController/markAsAbsent */
  markAsAbsent(): Observable<void> {
    return this.http.post<void>('/api/channelReportController/markAsAbsent', null);
  }

  /** POST /api/channelReportController/navigateToFutureIncomeForChanneling */
  navigateToFutureIncomeForChanneling(): Observable<void> {
    return this.http.post<void>('/api/channelReportController/navigateToFutureIncomeForChanneling', null);
  }

  /** POST /api/channelReportController/navigateToIncomeForAgentBookings */
  navigateToIncomeForAgentBookings(): Observable<void> {
    return this.http.post<void>('/api/channelReportController/navigateToIncomeForAgentBookings', null);
  }

  /** POST /api/channelReportController/navigateToIncomeForScanning */
  navigateToIncomeForScanning(): Observable<void> {
    return this.http.post<void>('/api/channelReportController/navigateToIncomeForScanning', null);
  }

  /** POST /api/channelReportController/navigateToServiceCategoryWiseIncomeForChanneling */
  navigateToServiceCategoryWiseIncomeForChanneling(): Observable<void> {
    return this.http.post<void>('/api/channelReportController/navigateToServiceCategoryWiseIncomeForChanneling', null);
  }

  /** GET /api/channelReportController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/netTotal');
  }

  /** GET /api/channelReportController/paid */
  getPaid(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportController/paid');
  }

  /** GET /api/channelReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/channelReportController/paymentMethod');
  }

  /** GET /api/channelReportController/paymentMethods */
  getPaymentMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/channelReportController/paymentMethods');
  }

  /** GET /api/channelReportController/repayTotalFee */
  getRepayTotalFee(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/repayTotalFee');
  }

  /** GET /api/channelReportController/reportStatus */
  getReportStatus(): Observable<string> {
    return this.http.get<string>('/api/channelReportController/reportStatus');
  }

  /** GET /api/channelReportController/summaryAbsentPatients */
  getSummaryAbsentPatients(): Observable<ChannelReportControllerSummaryAbsentPatientsView> {
    return this.http.get<ChannelReportControllerSummaryAbsentPatientsView>('/api/channelReportController/summaryAbsentPatients');
  }

  /** GET /api/channelReportController/taxTotal */
  getTaxTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/taxTotal');
  }

  /** GET /api/channelReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/channelReportController/toDate');
  }

  /** GET /api/channelReportController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportController/total');
  }
}
