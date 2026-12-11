// Typed client of the REST endpoints that replace the JSF backing bean `inwardInvoiceJournalController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, InwardChargeType, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardInvoiceJournalControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardInvoiceJournalController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/inwardInvoiceJournalController/admissionStatus');
  }

  /** GET /api/inwardInvoiceJournalController/allChargeTypes */
  getAllChargeTypes(): Observable<InwardChargeType[]> {
    return this.http.get<InwardChargeType[]>('/api/inwardInvoiceJournalController/allChargeTypes');
  }

  /** GET /api/inwardInvoiceJournalController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/inwardInvoiceJournalController/dateBasis');
  }

  /** GET /api/inwardInvoiceJournalController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardInvoiceJournalController/fromDate');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalAdjustment */
  getGrandTotalAdjustment(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalAdjustment');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalBillLevelDiscount */
  getGrandTotalBillLevelDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalBillLevelDiscount');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalChargeTypeDiscount */
  getGrandTotalChargeTypeDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalChargeTypeDiscount');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalCharges */
  getGrandTotalCharges(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalCharges');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalCreditCompanyDue */
  getGrandTotalCreditCompanyDue(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalCreditCompanyDue');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalCreditSettlement */
  getGrandTotalCreditSettlement(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalCreditSettlement');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalDeposit */
  getGrandTotalDeposit(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalDeposit');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalDiscount */
  getGrandTotalDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalDiscount');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalFinalPayment */
  getGrandTotalFinalPayment(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalFinalPayment');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalGross */
  getGrandTotalGross(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalGross');
  }

  /** GET /api/inwardInvoiceJournalController/grandTotalServiceCharge */
  getGrandTotalServiceCharge(): Observable<number> {
    return this.http.get<number>('/api/inwardInvoiceJournalController/grandTotalServiceCharge');
  }

  /** POST /api/inwardInvoiceJournalController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/inwardInvoiceJournalController/makeNull', null);
  }

  /** GET /api/inwardInvoiceJournalController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardInvoiceJournalController/paymentMethod');
  }

  /** GET /api/inwardInvoiceJournalController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardInvoiceJournalController/toDate');
  }
}
