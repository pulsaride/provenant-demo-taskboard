// Typed client of the REST endpoints that replace the JSF backing bean `staffPaymentBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffPaymentBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffPaymentBillController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffPaymentBillController/fromDate');
  }

  /** POST /api/staffPaymentBillController/navigateToViewOpdPayProfessionalPayments */
  navigateToViewOpdPayProfessionalPayments(): Observable<void> {
    return this.http.post<void>('/api/staffPaymentBillController/navigateToViewOpdPayProfessionalPayments', null);
  }

  /** POST /api/staffPaymentBillController/newPayment */
  newPayment(): Observable<void> {
    return this.http.post<void>('/api/staffPaymentBillController/newPayment', null);
  }

  /** GET /api/staffPaymentBillController/patientPhn */
  getPatientPhn(): Observable<string> {
    return this.http.get<string>('/api/staffPaymentBillController/patientPhn');
  }

  /** GET /api/staffPaymentBillController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/staffPaymentBillController/paymentMethod');
  }

  /** GET /api/staffPaymentBillController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffPaymentBillController/toDate');
  }

  /** GET /api/staffPaymentBillController/totalDue */
  getTotalDue(): Observable<number> {
    return this.http.get<number>('/api/staffPaymentBillController/totalDue');
  }

  /** GET /api/staffPaymentBillController/totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute */
  getTotalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute(): Observable<number> {
    return this.http.get<number>('/api/staffPaymentBillController/totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute');
  }

  /** GET /api/staffPaymentBillController/totalPaying */
  getTotalPaying(): Observable<number> {
    return this.http.get<number>('/api/staffPaymentBillController/totalPaying');
  }

  /** GET /api/staffPaymentBillController/totalPayingWithoutWht */
  getTotalPayingWithoutWht(): Observable<number> {
    return this.http.get<number>('/api/staffPaymentBillController/totalPayingWithoutWht');
  }

  /** GET /api/staffPaymentBillController/withholdingTax */
  getWithholdingTax(): Observable<number> {
    return this.http.get<number>('/api/staffPaymentBillController/withholdingTax');
  }

  /** GET /api/staffPaymentBillController/withholdingTaxCalculationStatus */
  getWithholdingTaxCalculationStatus(): Observable<string> {
    return this.http.get<string>('/api/staffPaymentBillController/withholdingTaxCalculationStatus');
  }

  /** GET /api/staffPaymentBillController/withholdingTaxCalculationStatuses */
  getWithholdingTaxCalculationStatuses(): Observable<string[]> {
    return this.http.get<string[]>('/api/staffPaymentBillController/withholdingTaxCalculationStatuses');
  }

  /** GET /api/staffPaymentBillController/withholdingTaxLimit */
  getWithholdingTaxLimit(): Observable<number> {
    return this.http.get<number>('/api/staffPaymentBillController/withholdingTaxLimit');
  }

  /** GET /api/staffPaymentBillController/withholdingTaxPercentage */
  getWithholdingTaxPercentage(): Observable<number> {
    return this.http.get<number>('/api/staffPaymentBillController/withholdingTaxPercentage');
  }
}
