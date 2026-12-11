// Typed client of the REST endpoints that replace the JSF backing bean `channelReportTemplateController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChannelReportTemplateControllerChannelBillClassListRequest, ChannelReportTemplateControllerChannelBillListCreatedDateRequest, ChannelReportTemplateControllerChannelBillListSessionDateRequest, ChannelReportTemplateControllerChannelConsultantCountDTOsView, ChannelReportTemplateControllerCreateAllChannelBillReportByCreatedDateRequest, ChannelReportTemplateControllerCreateAllChannelBillReportBySessionDateRequest, ChannelReportTemplateControllerCreateBillSession_report_1Request, ChannelReportTemplateControllerCreateChannelFeesRequest, ChannelReportTemplateControllerCreateConsultantCountTableByCreatedDateRequest, ChannelReportTemplateControllerCreateConsultantCountTableBySessionDateRequest, ChannelReportTemplateControllerCreateDailyDoctorAnalysisDisplayRequest, ChannelReportTemplateControllerCreateDailyDoctorAnalysisRequest, ChannelReportTemplateControllerCreateDepartmentBillsRequest, ChannelReportTemplateControllerCreateTotalDoctorAllRequest, ChannelReportTemplateControllerMakeNullRequest, ChannelReportTemplateControllerUpdateChannelRequest, ChannelReportTemplateControllerValueListView, FeeType, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ChannelReportTemplateControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/channelReportTemplateController/agncyOnCall */
  getAgncyOnCall(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTemplateController/agncyOnCall');
  }

  /** GET /api/channelReportTemplateController/billTypeInOBReport */
  getBillTypeInOBReport(): Observable<string[]> {
    return this.http.get<string[]>('/api/channelReportTemplateController/billTypeInOBReport');
  }

  /** GET /api/channelReportTemplateController/billedBillTotal */
  getBilledBillTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/billedBillTotal');
  }

  /** GET /api/channelReportTemplateController/cancelTotal */
  getCancelTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/cancelTotal');
  }

  /** GET /api/channelReportTemplateController/canceledBillTotl */
  getCanceledBillTotl(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/canceledBillTotl');
  }

  /** POST /api/channelReportTemplateController/channelBillClassList */
  channelBillClassList(body: ChannelReportTemplateControllerChannelBillClassListRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/channelBillClassList', body);
  }

  /** POST /api/channelReportTemplateController/channelBillListCreatedDate */
  channelBillListCreatedDate(body: ChannelReportTemplateControllerChannelBillListCreatedDateRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/channelBillListCreatedDate', body);
  }

  /** POST /api/channelReportTemplateController/channelBillListSessionDate */
  channelBillListSessionDate(body: ChannelReportTemplateControllerChannelBillListSessionDateRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/channelBillListSessionDate', body);
  }

  /** GET /api/channelReportTemplateController/channelConsultantCountDTOs */
  getChannelConsultantCountDTOs(): Observable<ChannelReportTemplateControllerChannelConsultantCountDTOsView[]> {
    return this.http.get<ChannelReportTemplateControllerChannelConsultantCountDTOsView[]>('/api/channelReportTemplateController/channelConsultantCountDTOs');
  }

  /** POST /api/channelReportTemplateController/clearAll */
  clearAll(): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/clearAll', null);
  }

  /** POST /api/channelReportTemplateController/clearWithDefultValue */
  clearWithDefultValue(): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/clearWithDefultValue', null);
  }

  /** POST /api/channelReportTemplateController/createAllChannelBillReportByCreatedDate */
  createAllChannelBillReportByCreatedDate(body: ChannelReportTemplateControllerCreateAllChannelBillReportByCreatedDateRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/createAllChannelBillReportByCreatedDate', body);
  }

  /** POST /api/channelReportTemplateController/createAllChannelBillReportBySessionDate */
  createAllChannelBillReportBySessionDate(body: ChannelReportTemplateControllerCreateAllChannelBillReportBySessionDateRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/createAllChannelBillReportBySessionDate', body);
  }

  /** POST /api/channelReportTemplateController/createBillSession_report_1 */
  createBillSession_report_1(body: ChannelReportTemplateControllerCreateBillSession_report_1Request): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/createBillSession_report_1', body);
  }

  /** POST /api/channelReportTemplateController/createChannelFees */
  createChannelFees(body: ChannelReportTemplateControllerCreateChannelFeesRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/createChannelFees', body);
  }

  /** POST /api/channelReportTemplateController/createConsultantCountTableByCreatedDate */
  createConsultantCountTableByCreatedDate(body: ChannelReportTemplateControllerCreateConsultantCountTableByCreatedDateRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/createConsultantCountTableByCreatedDate', body);
  }

  /** POST /api/channelReportTemplateController/createConsultantCountTableBySessionDate */
  createConsultantCountTableBySessionDate(body: ChannelReportTemplateControllerCreateConsultantCountTableBySessionDateRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/createConsultantCountTableBySessionDate', body);
  }

  /** POST /api/channelReportTemplateController/createDailyDoctorAnalysis */
  createDailyDoctorAnalysis(body: ChannelReportTemplateControllerCreateDailyDoctorAnalysisRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/createDailyDoctorAnalysis', body);
  }

  /** POST /api/channelReportTemplateController/createDailyDoctorAnalysisDisplay */
  createDailyDoctorAnalysisDisplay(body: ChannelReportTemplateControllerCreateDailyDoctorAnalysisDisplayRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/createDailyDoctorAnalysisDisplay', body);
  }

  /** POST /api/channelReportTemplateController/createDepartmentBills */
  createDepartmentBills(body: ChannelReportTemplateControllerCreateDepartmentBillsRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/createDepartmentBills', body);
  }

  /** POST /api/channelReportTemplateController/createTotalDoctorAll */
  createTotalDoctorAll(body: ChannelReportTemplateControllerCreateTotalDoctorAllRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/createTotalDoctorAll', body);
  }

  /** GET /api/channelReportTemplateController/doctorFeeBilledTotal */
  getDoctorFeeBilledTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/doctorFeeBilledTotal');
  }

  /** GET /api/channelReportTemplateController/doctorFeeCancellededTotal */
  getDoctorFeeCancellededTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/doctorFeeCancellededTotal');
  }

  /** GET /api/channelReportTemplateController/doctorFeeRefundededTotal */
  getDoctorFeeRefundededTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/doctorFeeRefundededTotal');
  }

  /** GET /api/channelReportTemplateController/feeType */
  getFeeType(): Observable<FeeType> {
    return this.http.get<FeeType>('/api/channelReportTemplateController/feeType');
  }

  /** GET /api/channelReportTemplateController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/channelReportTemplateController/fromDate');
  }

  /** GET /api/channelReportTemplateController/generatedReportTypeInOBReport */
  getGeneratedReportTypeInOBReport(): Observable<string> {
    return this.http.get<string>('/api/channelReportTemplateController/generatedReportTypeInOBReport');
  }

  /** GET /api/channelReportTemplateController/grantNetTotal */
  getGrantNetTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/grantNetTotal');
  }

  /** GET /api/channelReportTemplateController/hospitalFeeBilledTotal */
  getHospitalFeeBilledTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/hospitalFeeBilledTotal');
  }

  /** GET /api/channelReportTemplateController/hospitalFeeCancellededTotal */
  getHospitalFeeCancellededTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/hospitalFeeCancellededTotal');
  }

  /** GET /api/channelReportTemplateController/hospitalFeeRefundededTotal */
  getHospitalFeeRefundededTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/hospitalFeeRefundededTotal');
  }

  /** POST /api/channelReportTemplateController/makeNull */
  makeNull(body: ChannelReportTemplateControllerMakeNullRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/makeNull', body);
  }

  /** POST /api/channelReportTemplateController/navigateToCategorySessionCount */
  navigateToCategorySessionCount(): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/navigateToCategorySessionCount', null);
  }

  /** POST /api/channelReportTemplateController/navigateToChannlingDoctorCount */
  navigateToChannlingDoctorCount(): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/navigateToChannlingDoctorCount', null);
  }

  /** POST /api/channelReportTemplateController/navigateToChannlingSessionCount */
  navigateToChannlingSessionCount(): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/navigateToChannlingSessionCount', null);
  }

  /** POST /api/channelReportTemplateController/navigateToOnlineBookings */
  navigateToOnlineBookings(): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/navigateToOnlineBookings', null);
  }

  /** GET /api/channelReportTemplateController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/netTotal');
  }

  /** GET /api/channelReportTemplateController/netTotalDoc */
  getNetTotalDoc(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/netTotalDoc');
  }

  /** GET /api/channelReportTemplateController/paid */
  getPaid(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTemplateController/paid');
  }

  /** GET /api/channelReportTemplateController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/channelReportTemplateController/paymentMethod');
  }

  /** GET /api/channelReportTemplateController/refundBillTotal */
  getRefundBillTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/refundBillTotal');
  }

  /** GET /api/channelReportTemplateController/refundTotal */
  getRefundTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/refundTotal');
  }

  /** GET /api/channelReportTemplateController/reportTypesInOBReport */
  getReportTypesInOBReport(): Observable<string[]> {
    return this.http.get<string[]>('/api/channelReportTemplateController/reportTypesInOBReport');
  }

  /** GET /api/channelReportTemplateController/selectedBillTypeInOBReport */
  getSelectedBillTypeInOBReport(): Observable<string> {
    return this.http.get<string>('/api/channelReportTemplateController/selectedBillTypeInOBReport');
  }

  /** GET /api/channelReportTemplateController/selectedReportTypeInOBReport */
  getSelectedReportTypeInOBReport(): Observable<string> {
    return this.http.get<string>('/api/channelReportTemplateController/selectedReportTypeInOBReport');
  }

  /** GET /api/channelReportTemplateController/sessoinDate */
  getSessoinDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTemplateController/sessoinDate');
  }

  /** GET /api/channelReportTemplateController/showPatient */
  getShowPatient(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTemplateController/showPatient');
  }

  /** GET /api/channelReportTemplateController/summery */
  getSummery(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTemplateController/summery');
  }

  /** GET /api/channelReportTemplateController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/channelReportTemplateController/toDate');
  }

  /** GET /api/channelReportTemplateController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/total');
  }

  /** GET /api/channelReportTemplateController/totalBilled */
  getTotalBilled(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/totalBilled');
  }

  /** GET /api/channelReportTemplateController/totalBilledDoc */
  getTotalBilledDoc(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/totalBilledDoc');
  }

  /** GET /api/channelReportTemplateController/totalCancel */
  getTotalCancel(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/totalCancel');
  }

  /** GET /api/channelReportTemplateController/totalCancelDoc */
  getTotalCancelDoc(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/totalCancelDoc');
  }

  /** GET /api/channelReportTemplateController/totalNetTotalInOBReport */
  getTotalNetTotalInOBReport(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/totalNetTotalInOBReport');
  }

  /** GET /api/channelReportTemplateController/totalRefund */
  getTotalRefund(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/totalRefund');
  }

  /** GET /api/channelReportTemplateController/totalRefundDoc */
  getTotalRefundDoc(): Observable<number> {
    return this.http.get<number>('/api/channelReportTemplateController/totalRefundDoc');
  }

  /** POST /api/channelReportTemplateController/updateChannel */
  updateChannel(body: ChannelReportTemplateControllerUpdateChannelRequest): Observable<void> {
    return this.http.post<void>('/api/channelReportTemplateController/updateChannel', body);
  }

  /** GET /api/channelReportTemplateController/valueList */
  getValueList(): Observable<ChannelReportTemplateControllerValueListView[]> {
    return this.http.get<ChannelReportTemplateControllerValueListView[]>('/api/channelReportTemplateController/valueList');
  }

  /** GET /api/channelReportTemplateController/withDates */
  getWithDates(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelReportTemplateController/withDates');
  }
}
