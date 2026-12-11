// Typed client of the REST endpoints that replace the JSF backing bean `bhtPaymentSummaryReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BhtPaymentSummaryReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bhtPaymentSummaryReportController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/bhtPaymentSummaryReportController/admissionStatus');
  }

  /** GET /api/bhtPaymentSummaryReportController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/bhtPaymentSummaryReportController/dateBasis');
  }

  /** GET /api/bhtPaymentSummaryReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/bhtPaymentSummaryReportController/fromDate');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalAllMoneyIn */
  getGrandTotalAllMoneyIn(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalAllMoneyIn');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalBalance */
  getGrandTotalBalance(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalBalance');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalCreditBalance */
  getGrandTotalCreditBalance(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalCreditBalance');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalCreditBilled */
  getGrandTotalCreditBilled(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalCreditBilled');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalCreditSettlement */
  getGrandTotalCreditSettlement(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalCreditSettlement');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalDepositCard */
  getGrandTotalDepositCard(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalDepositCard');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalDepositCash */
  getGrandTotalDepositCash(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalDepositCash');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalDepositOther */
  getGrandTotalDepositOther(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalDepositOther');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalDeposits */
  getGrandTotalDeposits(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalDeposits');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalFinalBills */
  getGrandTotalFinalBills(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalFinalBills');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalPaymentCard */
  getGrandTotalPaymentCard(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalPaymentCard');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalPaymentCash */
  getGrandTotalPaymentCash(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalPaymentCash');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalPaymentCredit */
  getGrandTotalPaymentCredit(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalPaymentCredit');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalPaymentOther */
  getGrandTotalPaymentOther(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalPaymentOther');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalPayments */
  getGrandTotalPayments(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalPayments');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalPostFinalCard */
  getGrandTotalPostFinalCard(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalPostFinalCard');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalPostFinalCash */
  getGrandTotalPostFinalCash(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalPostFinalCash');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalPostFinalCredit */
  getGrandTotalPostFinalCredit(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalPostFinalCredit');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalPostFinalOther */
  getGrandTotalPostFinalOther(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalPostFinalOther');
  }

  /** GET /api/bhtPaymentSummaryReportController/grandTotalPostFinalPayments */
  getGrandTotalPostFinalPayments(): Observable<number> {
    return this.http.get<number>('/api/bhtPaymentSummaryReportController/grandTotalPostFinalPayments');
  }

  /** POST /api/bhtPaymentSummaryReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/bhtPaymentSummaryReportController/makeNull', null);
  }

  /** GET /api/bhtPaymentSummaryReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/bhtPaymentSummaryReportController/paymentMethod');
  }

  /** GET /api/bhtPaymentSummaryReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/bhtPaymentSummaryReportController/toDate');
  }
}
