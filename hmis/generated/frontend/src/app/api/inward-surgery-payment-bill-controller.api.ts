// Typed client of the REST endpoints that replace the JSF backing bean `inwardSurgeryPaymentBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardSurgeryPaymentBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardSurgeryPaymentBillController/feeCollectedByDoctor */
  getFeeCollectedByDoctor(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardSurgeryPaymentBillController/feeCollectedByDoctor');
  }

  /** GET /api/inwardSurgeryPaymentBillController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardSurgeryPaymentBillController/fromDate');
  }

  /** GET /api/inwardSurgeryPaymentBillController/holdOverrideAcknowledged */
  getHoldOverrideAcknowledged(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardSurgeryPaymentBillController/holdOverrideAcknowledged');
  }

  /** GET /api/inwardSurgeryPaymentBillController/holdOverrideReason */
  getHoldOverrideReason(): Observable<string> {
    return this.http.get<string>('/api/inwardSurgeryPaymentBillController/holdOverrideReason');
  }

  /** POST /api/inwardSurgeryPaymentBillController/navigateToInwardSurgeryPayment */
  navigateToInwardSurgeryPayment(): Observable<void> {
    return this.http.post<void>('/api/inwardSurgeryPaymentBillController/navigateToInwardSurgeryPayment', null);
  }

  /** GET /api/inwardSurgeryPaymentBillController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardSurgeryPaymentBillController/paymentMethod');
  }

  /** GET /api/inwardSurgeryPaymentBillController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardSurgeryPaymentBillController/toDate');
  }

  /** GET /api/inwardSurgeryPaymentBillController/totalDue */
  getTotalDue(): Observable<number> {
    return this.http.get<number>('/api/inwardSurgeryPaymentBillController/totalDue');
  }

  /** GET /api/inwardSurgeryPaymentBillController/totalOnHold */
  getTotalOnHold(): Observable<number> {
    return this.http.get<number>('/api/inwardSurgeryPaymentBillController/totalOnHold');
  }

  /** GET /api/inwardSurgeryPaymentBillController/totalPaidForCurrentSurgeonForCurrentMonthForCurrentInstitute */
  getTotalPaidForCurrentSurgeonForCurrentMonthForCurrentInstitute(): Observable<number> {
    return this.http.get<number>('/api/inwardSurgeryPaymentBillController/totalPaidForCurrentSurgeonForCurrentMonthForCurrentInstitute');
  }

  /** GET /api/inwardSurgeryPaymentBillController/totalPaying */
  getTotalPaying(): Observable<number> {
    return this.http.get<number>('/api/inwardSurgeryPaymentBillController/totalPaying');
  }

  /** GET /api/inwardSurgeryPaymentBillController/totalPayingWithoutWht */
  getTotalPayingWithoutWht(): Observable<number> {
    return this.http.get<number>('/api/inwardSurgeryPaymentBillController/totalPayingWithoutWht');
  }

  /** GET /api/inwardSurgeryPaymentBillController/withholdingTax */
  getWithholdingTax(): Observable<number> {
    return this.http.get<number>('/api/inwardSurgeryPaymentBillController/withholdingTax');
  }

  /** GET /api/inwardSurgeryPaymentBillController/withholdingTaxCalculationStatus */
  getWithholdingTaxCalculationStatus(): Observable<string> {
    return this.http.get<string>('/api/inwardSurgeryPaymentBillController/withholdingTaxCalculationStatus');
  }

  /** GET /api/inwardSurgeryPaymentBillController/withholdingTaxCalculationStatuses */
  getWithholdingTaxCalculationStatuses(): Observable<string[]> {
    return this.http.get<string[]>('/api/inwardSurgeryPaymentBillController/withholdingTaxCalculationStatuses');
  }

  /** GET /api/inwardSurgeryPaymentBillController/withholdingTaxLimit */
  getWithholdingTaxLimit(): Observable<number> {
    return this.http.get<number>('/api/inwardSurgeryPaymentBillController/withholdingTaxLimit');
  }

  /** GET /api/inwardSurgeryPaymentBillController/withholdingTaxPercentage */
  getWithholdingTaxPercentage(): Observable<number> {
    return this.http.get<number>('/api/inwardSurgeryPaymentBillController/withholdingTaxPercentage');
  }
}
