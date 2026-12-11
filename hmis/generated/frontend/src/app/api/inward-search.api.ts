// Typed client of the REST endpoints that replace the JSF backing bean `inwardSearch`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardSearchCancelBillPaymentRequest, InwardSearchCancelBillRefundRequest, InwardSearchCancelDepositBillPaymentRequest, InwardSearchCancelFinalBillPaymentRequest, InwardSearchCancelInwardDepositBillRequest, InwardSearchCancelPaymentBillRequest, InwardSearchCancelProfessionalRequest, InwardSearchCancelProvisionalBillPaymentRequest, InwardSearchNavigateToProfessionalFeeListRequest, InwardSearchRefillPaymentDetailRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardSearchApi {
  private readonly http = inject(HttpClient);

  /** POST /api/inwardSearch/cancelBillPayment */
  cancelBillPayment(body: InwardSearchCancelBillPaymentRequest): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/cancelBillPayment', body);
  }

  /** POST /api/inwardSearch/cancelBillRefund */
  cancelBillRefund(body: InwardSearchCancelBillRefundRequest): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/cancelBillRefund', body);
  }

  /** POST /api/inwardSearch/cancelDepositBillPayment */
  cancelDepositBillPayment(body: InwardSearchCancelDepositBillPaymentRequest): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/cancelDepositBillPayment', body);
  }

  /** POST /api/inwardSearch/cancelFinalBillPayment */
  cancelFinalBillPayment(body: InwardSearchCancelFinalBillPaymentRequest): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/cancelFinalBillPayment', body);
  }

  /** POST /api/inwardSearch/cancelInwardDepositBill */
  cancelInwardDepositBill(body: InwardSearchCancelInwardDepositBillRequest): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/cancelInwardDepositBill', body);
  }

  /** POST /api/inwardSearch/cancelPaymentBill */
  cancelPaymentBill(body: InwardSearchCancelPaymentBillRequest): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/cancelPaymentBill', body);
  }

  /** POST /api/inwardSearch/cancelProfessional */
  cancelProfessional(body: InwardSearchCancelProfessionalRequest): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/cancelProfessional', body);
  }

  /** POST /api/inwardSearch/cancelProvisionalBillPayment */
  cancelProvisionalBillPayment(body: InwardSearchCancelProvisionalBillPaymentRequest): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/cancelProvisionalBillPayment', body);
  }

  /** POST /api/inwardSearch/cancelSurgeryBill */
  cancelSurgeryBill(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/cancelSurgeryBill', null);
  }

  /** POST /api/inwardSearch/cancelTheatreProfessionalFeeBill */
  cancelTheatreProfessionalFeeBill(body: string): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/cancelTheatreProfessionalFeeBill', body);
  }

  /** GET /api/inwardSearch/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/inwardSearch/comment');
  }

  /** GET /api/inwardSearch/emailBody */
  getEmailBody(): Observable<string> {
    return this.http.get<string>('/api/inwardSearch/emailBody');
  }

  /** GET /api/inwardSearch/emailRecipient */
  getEmailRecipient(): Observable<string> {
    return this.http.get<string>('/api/inwardSearch/emailRecipient');
  }

  /** GET /api/inwardSearch/emailSubject */
  getEmailSubject(): Observable<string> {
    return this.http.get<string>('/api/inwardSearch/emailSubject');
  }

  /** GET /api/inwardSearch/expectedBillId */
  getExpectedBillId(): Observable<string> {
    return this.http.get<string>('/api/inwardSearch/expectedBillId');
  }

  /** GET /api/inwardSearch/inwardDepositCancelationPaymentMethods */
  getInwardDepositCancelationPaymentMethods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/inwardSearch/inwardDepositCancelationPaymentMethods');
  }

  /** POST /api/inwardSearch/markAsChecked */
  markAsChecked(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/markAsChecked', null);
  }

  /** POST /api/inwardSearch/markAsUnChecked */
  markAsUnChecked(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/markAsUnChecked', null);
  }

  /** POST /api/inwardSearch/navigateDoctorPayment */
  navigateDoctorPayment(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/navigateDoctorPayment', null);
  }

  /** POST /api/inwardSearch/navigateMakeDeposit */
  navigateMakeDeposit(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/navigateMakeDeposit', null);
  }

  /** POST /api/inwardSearch/navigateToCancelInwardServiceBillFromReprint */
  navigateToCancelInwardServiceBillFromReprint(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/navigateToCancelInwardServiceBillFromReprint', null);
  }

  /** POST /api/inwardSearch/navigateToDepositBillCancellation */
  navigateToDepositBillCancellation(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/navigateToDepositBillCancellation', null);
  }

  /** POST /api/inwardSearch/navigateToFinalBillForAdmission */
  navigateToFinalBillForAdmission(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/navigateToFinalBillForAdmission', null);
  }

  /** POST /api/inwardSearch/navigateToManageFinalBills */
  navigateToManageFinalBills(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/navigateToManageFinalBills', null);
  }

  /** POST /api/inwardSearch/navigateToProfessionalFeeList */
  navigateToProfessionalFeeList(body: InwardSearchNavigateToProfessionalFeeListRequest): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/navigateToProfessionalFeeList', body);
  }

  /** POST /api/inwardSearch/navigateToProvisionalBillForAdmission */
  navigateToProvisionalBillForAdmission(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/navigateToProvisionalBillForAdmission', null);
  }

  /** GET /api/inwardSearch/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardSearch/paymentMethod');
  }

  /** POST /api/inwardSearch/refillPaymentDetail */
  refillPaymentDetail(body: InwardSearchRefillPaymentDetailRequest): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/refillPaymentDetail', body);
  }

  /** POST /api/inwardSearch/refreshFinalBillBackwordReferenceBills */
  refreshFinalBillBackwordReferenceBills(): Observable<void> {
    return this.http.post<void>('/api/inwardSearch/refreshFinalBillBackwordReferenceBills', null);
  }

  /** GET /api/inwardSearch/showOrginalBill */
  getShowOrginalBill(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardSearch/showOrginalBill');
  }

  /** GET /api/inwardSearch/showZeroInwardChargeCategoryTypes */
  getShowZeroInwardChargeCategoryTypes(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardSearch/showZeroInwardChargeCategoryTypes');
  }

  /** GET /api/inwardSearch/withProfessionalFee */
  getWithProfessionalFee(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardSearch/withProfessionalFee');
  }
}
