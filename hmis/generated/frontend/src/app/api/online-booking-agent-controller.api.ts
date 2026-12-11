// Typed client of the REST endpoints that replace the JSF backing bean `onlineBookingAgentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OnlineBookingAgentControllerAnalyticDtoView, OnlineBookingAgentControllerCancelAgentDirectFundBillRequest, OnlineBookingAgentControllerCancelBillView, OnlineBookingAgentControllerPaidToHospitalBillView, OnlineBookingAgentControllerPaidToHospitalDirectFundBillView, OnlineBookingAgentControllerPaidToHospitalListView, OnlineBookingStatus, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OnlineBookingAgentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/onlineBookingAgentController/analyticDto */
  getAnalyticDto(): Observable<OnlineBookingAgentControllerAnalyticDtoView> {
    return this.http.get<OnlineBookingAgentControllerAnalyticDtoView>('/api/onlineBookingAgentController/analyticDto');
  }

  /** GET /api/onlineBookingAgentController/billStatus */
  getBillStatus(): Observable<string> {
    return this.http.get<string>('/api/onlineBookingAgentController/billStatus');
  }

  /** POST /api/onlineBookingAgentController/cancelAgentDirectFundBill */
  cancelAgentDirectFundBill(body: OnlineBookingAgentControllerCancelAgentDirectFundBillRequest): Observable<void> {
    return this.http.post<void>('/api/onlineBookingAgentController/cancelAgentDirectFundBill', body);
  }

  /** GET /api/onlineBookingAgentController/cancelBill */
  getCancelBill(): Observable<OnlineBookingAgentControllerCancelBillView> {
    return this.http.get<OnlineBookingAgentControllerCancelBillView>('/api/onlineBookingAgentController/cancelBill');
  }

  /** GET /api/onlineBookingAgentController/cancelPaymentMethod */
  getCancelPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/onlineBookingAgentController/cancelPaymentMethod');
  }

  /** GET /api/onlineBookingAgentController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/onlineBookingAgentController/comment');
  }

  /** POST /api/onlineBookingAgentController/delete */
  delete(): Observable<void> {
    return this.http.post<void>('/api/onlineBookingAgentController/delete', null);
  }

  /** GET /api/onlineBookingAgentController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/onlineBookingAgentController/fromDate');
  }

  /** GET /api/onlineBookingAgentController/onlineBookingStatus */
  getOnlineBookingStatus(): Observable<OnlineBookingStatus> {
    return this.http.get<OnlineBookingStatus>('/api/onlineBookingAgentController/onlineBookingStatus');
  }

  /** GET /api/onlineBookingAgentController/onlineBookingStatusList */
  getOnlineBookingStatusList(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/onlineBookingAgentController/onlineBookingStatusList');
  }

  /** GET /api/onlineBookingAgentController/paidStatus */
  getPaidStatus(): Observable<boolean> {
    return this.http.get<boolean>('/api/onlineBookingAgentController/paidStatus');
  }

  /** GET /api/onlineBookingAgentController/paidToHospitalBill */
  getPaidToHospitalBill(): Observable<OnlineBookingAgentControllerPaidToHospitalBillView> {
    return this.http.get<OnlineBookingAgentControllerPaidToHospitalBillView>('/api/onlineBookingAgentController/paidToHospitalBill');
  }

  /** GET /api/onlineBookingAgentController/paidToHospitalDirectFundBill */
  getPaidToHospitalDirectFundBill(): Observable<OnlineBookingAgentControllerPaidToHospitalDirectFundBillView> {
    return this.http.get<OnlineBookingAgentControllerPaidToHospitalDirectFundBillView>('/api/onlineBookingAgentController/paidToHospitalDirectFundBill');
  }

  /** GET /api/onlineBookingAgentController/paidToHospitalList */
  getPaidToHospitalList(): Observable<OnlineBookingAgentControllerPaidToHospitalListView[]> {
    return this.http.get<OnlineBookingAgentControllerPaidToHospitalListView[]>('/api/onlineBookingAgentController/paidToHospitalList');
  }

  /** GET /api/onlineBookingAgentController/paidToHospitalPaymentMethod */
  getPaidToHospitalPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/onlineBookingAgentController/paidToHospitalPaymentMethod');
  }

  /** GET /api/onlineBookingAgentController/paidToHospitalTotal */
  getPaidToHospitalTotal(): Observable<number> {
    return this.http.get<number>('/api/onlineBookingAgentController/paidToHospitalTotal');
  }

  /** GET /api/onlineBookingAgentController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/onlineBookingAgentController/toDate');
  }
}
