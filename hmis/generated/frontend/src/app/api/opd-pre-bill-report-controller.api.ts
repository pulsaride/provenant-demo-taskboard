// Typed client of the REST endpoints that replace the JSF backing bean `opdPreBillReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OpdPreBillReportControllerCreateCashierTableByAllUserPaymentDetailRequest, OpdPreBillReportControllerCreateCashierTableByAllUserPaymentSummeryRequest, OpdPreBillReportControllerCreateCashierTableByUserPaymentForDetailRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdPreBillReportControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/opdPreBillReportController/createCashierTableByAllUserPaymentDetail */
  createCashierTableByAllUserPaymentDetail(body: OpdPreBillReportControllerCreateCashierTableByAllUserPaymentDetailRequest): Observable<void> {
    return this.http.post<void>('/api/opdPreBillReportController/createCashierTableByAllUserPaymentDetail', body);
  }

  /** POST /api/opdPreBillReportController/createCashierTableByAllUserPaymentSummery */
  createCashierTableByAllUserPaymentSummery(body: OpdPreBillReportControllerCreateCashierTableByAllUserPaymentSummeryRequest): Observable<void> {
    return this.http.post<void>('/api/opdPreBillReportController/createCashierTableByAllUserPaymentSummery', body);
  }

  /** POST /api/opdPreBillReportController/createCashierTableByUserPaymentForDetail */
  createCashierTableByUserPaymentForDetail(body: OpdPreBillReportControllerCreateCashierTableByUserPaymentForDetailRequest): Observable<void> {
    return this.http.post<void>('/api/opdPreBillReportController/createCashierTableByUserPaymentForDetail', body);
  }

  /** GET /api/opdPreBillReportController/finalCardTot */
  getFinalCardTot(): Observable<number> {
    return this.http.get<number>('/api/opdPreBillReportController/finalCardTot');
  }

  /** GET /api/opdPreBillReportController/finalCashTot */
  getFinalCashTot(): Observable<number> {
    return this.http.get<number>('/api/opdPreBillReportController/finalCashTot');
  }

  /** GET /api/opdPreBillReportController/finalChequeTot */
  getFinalChequeTot(): Observable<number> {
    return this.http.get<number>('/api/opdPreBillReportController/finalChequeTot');
  }

  /** GET /api/opdPreBillReportController/finalCreditTot */
  getFinalCreditTot(): Observable<number> {
    return this.http.get<number>('/api/opdPreBillReportController/finalCreditTot');
  }

  /** GET /api/opdPreBillReportController/finalSlipTot */
  getFinalSlipTot(): Observable<number> {
    return this.http.get<number>('/api/opdPreBillReportController/finalSlipTot');
  }

  /** GET /api/opdPreBillReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/opdPreBillReportController/fromDate');
  }

  /** POST /api/opdPreBillReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/opdPreBillReportController/makeNull', null);
  }

  /** POST /api/opdPreBillReportController/navigateToReportCashierDetailedByUserPayment */
  navigateToReportCashierDetailedByUserPayment(): Observable<void> {
    return this.http.post<void>('/api/opdPreBillReportController/navigateToReportCashierDetailedByUserPayment', null);
  }

  /** POST /api/opdPreBillReportController/navigateToReportCashierSummeryAll */
  navigateToReportCashierSummeryAll(): Observable<void> {
    return this.http.post<void>('/api/opdPreBillReportController/navigateToReportCashierSummeryAll', null);
  }

  /** POST /api/opdPreBillReportController/navigateToReportCashierSummeryAllTotalOnly */
  navigateToReportCashierSummeryAllTotalOnly(): Observable<void> {
    return this.http.post<void>('/api/opdPreBillReportController/navigateToReportCashierSummeryAllTotalOnly', null);
  }

  /** POST /api/opdPreBillReportController/navigateToReportCashierSummeryByUserPayment */
  navigateToReportCashierSummeryByUserPayment(): Observable<void> {
    return this.http.post<void>('/api/opdPreBillReportController/navigateToReportCashierSummeryByUserPayment', null);
  }

  /** GET /api/opdPreBillReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/opdPreBillReportController/toDate');
  }
}
