// Typed client of the REST endpoints that replace the JSF backing bean `reportsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReportsControllerSearchKeywordView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReportsControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/reportsController/billed */
  getBilled(): Observable<number> {
    return this.http.get<number>('/api/reportsController/billed');
  }

  /** GET /api/reportsController/cashBookNumber */
  getCashBookNumber(): Observable<string> {
    return this.http.get<string>('/api/reportsController/cashBookNumber');
  }

  /** GET /api/reportsController/currentDate */
  getCurrentDate(): Observable<string> {
    return this.http.get<string>('/api/reportsController/currentDate');
  }

  /** GET /api/reportsController/dischargedStatus */
  getDischargedStatus(): Observable<string> {
    return this.http.get<string>('/api/reportsController/dischargedStatus');
  }

  /** GET /api/reportsController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/reportsController/discount');
  }

  /** GET /api/reportsController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/reportsController/fromDate');
  }

  /** GET /api/reportsController/gopAmount */
  getGopAmount(): Observable<number> {
    return this.http.get<number>('/api/reportsController/gopAmount');
  }

  /** GET /api/reportsController/invoiceNumber */
  getInvoiceNumber(): Observable<string> {
    return this.http.get<string>('/api/reportsController/invoiceNumber');
  }

  /** GET /api/reportsController/methodType */
  getMethodType(): Observable<string> {
    return this.http.get<string>('/api/reportsController/methodType');
  }

  /** GET /api/reportsController/mrnNo */
  getMrnNo(): Observable<string> {
    return this.http.get<string>('/api/reportsController/mrnNo');
  }

  /** GET /api/reportsController/nextIndex */
  getNextIndex(): Observable<number> {
    return this.http.get<number>('/api/reportsController/nextIndex');
  }

  /** GET /api/reportsController/paidByCompany */
  getPaidByCompany(): Observable<number> {
    return this.http.get<number>('/api/reportsController/paidByCompany');
  }

  /** GET /api/reportsController/paidByPatient */
  getPaidByPatient(): Observable<number> {
    return this.http.get<number>('/api/reportsController/paidByPatient');
  }

  /** GET /api/reportsController/payableByCompany */
  getPayableByCompany(): Observable<number> {
    return this.http.get<number>('/api/reportsController/payableByCompany');
  }

  /** GET /api/reportsController/payableByPatient */
  getPayableByPatient(): Observable<number> {
    return this.http.get<number>('/api/reportsController/payableByPatient');
  }

  /** GET /api/reportsController/remarks */
  getRemarks(): Observable<string> {
    return this.http.get<string>('/api/reportsController/remarks');
  }

  /** GET /api/reportsController/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/reportsController/reportType');
  }

  /** GET /api/reportsController/searchKeyword */
  getSearchKeyword(): Observable<ReportsControllerSearchKeywordView> {
    return this.http.get<ReportsControllerSearchKeywordView>('/api/reportsController/searchKeyword');
  }

  /** GET /api/reportsController/selectedDateType */
  getSelectedDateType(): Observable<string> {
    return this.http.get<string>('/api/reportsController/selectedDateType');
  }

  /** GET /api/reportsController/settlementStatus */
  getSettlementStatus(): Observable<string> {
    return this.http.get<string>('/api/reportsController/settlementStatus');
  }

  /** GET /api/reportsController/smsText */
  getSmsText(): Observable<string> {
    return this.http.get<string>('/api/reportsController/smsText');
  }

  /** GET /api/reportsController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/reportsController/toDate');
  }

  /** GET /api/reportsController/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/reportsController/visitType');
  }

  /** GET /api/reportsController/withDeletedBooks */
  getWithDeletedBooks(): Observable<boolean> {
    return this.http.get<boolean>('/api/reportsController/withDeletedBooks');
  }

  /** GET /api/reportsController/withInactiveBooks */
  getWithInactiveBooks(): Observable<boolean> {
    return this.http.get<boolean>('/api/reportsController/withInactiveBooks');
  }

  /** GET /api/reportsController/withProfessionalFee */
  getWithProfessionalFee(): Observable<boolean> {
    return this.http.get<boolean>('/api/reportsController/withProfessionalFee');
  }

  /** GET /api/reportsController/withoutDateRange */
  getWithoutDateRange(): Observable<boolean> {
    return this.http.get<boolean>('/api/reportsController/withoutDateRange');
  }
}
