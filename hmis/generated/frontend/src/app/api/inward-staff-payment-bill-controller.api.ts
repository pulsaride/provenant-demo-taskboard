// Typed client of the REST endpoints that replace the JSF backing bean `inwardStaffPaymentBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardStaffPaymentBillControllerDocPayListDischargedView, InwardStaffPaymentBillControllerDocPayListNotDischargedView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardStaffPaymentBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardStaffPaymentBillController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/inwardStaffPaymentBillController/dateBasis');
  }

  /** GET /api/inwardStaffPaymentBillController/docPayListDischarged */
  getDocPayListDischarged(): Observable<InwardStaffPaymentBillControllerDocPayListDischargedView[]> {
    return this.http.get<InwardStaffPaymentBillControllerDocPayListDischargedView[]>('/api/inwardStaffPaymentBillController/docPayListDischarged');
  }

  /** GET /api/inwardStaffPaymentBillController/docPayListNotDischarged */
  getDocPayListNotDischarged(): Observable<InwardStaffPaymentBillControllerDocPayListNotDischargedView[]> {
    return this.http.get<InwardStaffPaymentBillControllerDocPayListNotDischargedView[]>('/api/inwardStaffPaymentBillController/docPayListNotDischarged');
  }

  /** GET /api/inwardStaffPaymentBillController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardStaffPaymentBillController/fromDate');
  }

  /** GET /api/inwardStaffPaymentBillController/holdOverrideAcknowledged */
  getHoldOverrideAcknowledged(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardStaffPaymentBillController/holdOverrideAcknowledged');
  }

  /** GET /api/inwardStaffPaymentBillController/holdOverrideReason */
  getHoldOverrideReason(): Observable<string> {
    return this.http.get<string>('/api/inwardStaffPaymentBillController/holdOverrideReason');
  }

  /** POST /api/inwardStaffPaymentBillController/makenull */
  makenull(): Observable<void> {
    return this.http.post<void>('/api/inwardStaffPaymentBillController/makenull', null);
  }

  /** POST /api/inwardStaffPaymentBillController/navigateToInwardPayStaff */
  navigateToInwardPayStaff(): Observable<void> {
    return this.http.post<void>('/api/inwardStaffPaymentBillController/navigateToInwardPayStaff', null);
  }

  /** POST /api/inwardStaffPaymentBillController/navigateToViewInwardPayProfessionalPayments */
  navigateToViewInwardPayProfessionalPayments(): Observable<void> {
    return this.http.post<void>('/api/inwardStaffPaymentBillController/navigateToViewInwardPayProfessionalPayments', null);
  }

  /** GET /api/inwardStaffPaymentBillController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardStaffPaymentBillController/paymentMethod');
  }

  /** POST /api/inwardStaffPaymentBillController/settleBill */
  settleBill(): Observable<void> {
    return this.http.post<void>('/api/inwardStaffPaymentBillController/settleBill', null);
  }

  /** GET /api/inwardStaffPaymentBillController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardStaffPaymentBillController/toDate');
  }

  /** GET /api/inwardStaffPaymentBillController/totalDocFeeDueDischarged */
  getTotalDocFeeDueDischarged(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/totalDocFeeDueDischarged');
  }

  /** GET /api/inwardStaffPaymentBillController/totalDocFeeDueNotDischarged */
  getTotalDocFeeDueNotDischarged(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/totalDocFeeDueNotDischarged');
  }

  /** GET /api/inwardStaffPaymentBillController/totalDocFeePayDischarged */
  getTotalDocFeePayDischarged(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/totalDocFeePayDischarged');
  }

  /** GET /api/inwardStaffPaymentBillController/totalDocFeePayNotDischarged */
  getTotalDocFeePayNotDischarged(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/totalDocFeePayNotDischarged');
  }

  /** GET /api/inwardStaffPaymentBillController/totalDue */
  getTotalDue(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/totalDue');
  }

  /** GET /api/inwardStaffPaymentBillController/totalOnHold */
  getTotalOnHold(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/totalOnHold');
  }

  /** GET /api/inwardStaffPaymentBillController/totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute */
  getTotalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute');
  }

  /** GET /api/inwardStaffPaymentBillController/totalPaying */
  getTotalPaying(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/totalPaying');
  }

  /** GET /api/inwardStaffPaymentBillController/totalPayingCan */
  getTotalPayingCan(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/totalPayingCan');
  }

  /** GET /api/inwardStaffPaymentBillController/totalPayingWithoutWht */
  getTotalPayingWithoutWht(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/totalPayingWithoutWht');
  }

  /** GET /api/inwardStaffPaymentBillController/withholdingTax */
  getWithholdingTax(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/withholdingTax');
  }

  /** GET /api/inwardStaffPaymentBillController/withholdingTaxCalculationStatus */
  getWithholdingTaxCalculationStatus(): Observable<string> {
    return this.http.get<string>('/api/inwardStaffPaymentBillController/withholdingTaxCalculationStatus');
  }

  /** GET /api/inwardStaffPaymentBillController/withholdingTaxCalculationStatuses */
  getWithholdingTaxCalculationStatuses(): Observable<string[]> {
    return this.http.get<string[]>('/api/inwardStaffPaymentBillController/withholdingTaxCalculationStatuses');
  }

  /** GET /api/inwardStaffPaymentBillController/withholdingTaxLimit */
  getWithholdingTaxLimit(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/withholdingTaxLimit');
  }

  /** GET /api/inwardStaffPaymentBillController/withholdingTaxPercentage */
  getWithholdingTaxPercentage(): Observable<number> {
    return this.http.get<number>('/api/inwardStaffPaymentBillController/withholdingTaxPercentage');
  }
}
