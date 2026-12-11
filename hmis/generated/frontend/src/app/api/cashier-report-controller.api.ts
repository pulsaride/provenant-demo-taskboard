// Typed client of the REST endpoints that replace the JSF backing bean `cashierReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CashierReportControllerCalCashierDataCashierRequest, CashierReportControllerCalCashierDataChannelRequest, CashierReportControllerCalCashierDataRequest, CashierReportControllerCalCashierDataTotalOnlyCashierRequest, CashierReportControllerCalCashierDataTotalOnlyChannelRequest, CashierReportControllerCalCashierDataTotalOnlyRequest, CashierReportControllerCalCashierDataTotalOnlyWithoutProRequest, CashierReportControllerCurrentCashierView, CashierReportControllerDownloadAsCashierSummeryExcelRequest, CashierReportControllerExcelLisnerRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CashierReportControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/cashierReportController/calCashierData */
  calCashierData(body: CashierReportControllerCalCashierDataRequest): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/calCashierData', body);
  }

  /** POST /api/cashierReportController/calCashierDataCashier */
  calCashierDataCashier(body: CashierReportControllerCalCashierDataCashierRequest): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/calCashierDataCashier', body);
  }

  /** POST /api/cashierReportController/calCashierDataChannel */
  calCashierDataChannel(body: CashierReportControllerCalCashierDataChannelRequest): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/calCashierDataChannel', body);
  }

  /** POST /api/cashierReportController/calCashierDataTotalOnly */
  calCashierDataTotalOnly(body: CashierReportControllerCalCashierDataTotalOnlyRequest): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/calCashierDataTotalOnly', body);
  }

  /** POST /api/cashierReportController/calCashierDataTotalOnlyCashier */
  calCashierDataTotalOnlyCashier(body: CashierReportControllerCalCashierDataTotalOnlyCashierRequest): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/calCashierDataTotalOnlyCashier', body);
  }

  /** POST /api/cashierReportController/calCashierDataTotalOnlyChannel */
  calCashierDataTotalOnlyChannel(body: CashierReportControllerCalCashierDataTotalOnlyChannelRequest): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/calCashierDataTotalOnlyChannel', body);
  }

  /** POST /api/cashierReportController/calCashierDataTotalOnlyUsingReciptNo */
  calCashierDataTotalOnlyUsingReciptNo(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/calCashierDataTotalOnlyUsingReciptNo', null);
  }

  /** POST /api/cashierReportController/calCashierDataTotalOnlyWithoutPro */
  calCashierDataTotalOnlyWithoutPro(body: CashierReportControllerCalCashierDataTotalOnlyWithoutProRequest): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/calCashierDataTotalOnlyWithoutPro', body);
  }

  /** POST /api/cashierReportController/calCashierDataUsingReciptNo */
  calCashierDataUsingReciptNo(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/calCashierDataUsingReciptNo', null);
  }

  /** POST /api/cashierReportController/calculateCashierSummeryTotals */
  calculateCashierSummeryTotals(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/calculateCashierSummeryTotals', null);
  }

  /** GET /api/cashierReportController/currentCashier */
  getCurrentCashier(): Observable<CashierReportControllerCurrentCashierView> {
    return this.http.get<CashierReportControllerCurrentCashierView>('/api/cashierReportController/currentCashier');
  }

  /** POST /api/cashierReportController/downloadAsCashierSummeryExcel */
  downloadAsCashierSummeryExcel(body: CashierReportControllerDownloadAsCashierSummeryExcelRequest): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/downloadAsCashierSummeryExcel', body);
  }

  /** POST /api/cashierReportController/excelLisner */
  excelLisner(body: CashierReportControllerExcelLisnerRequest): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/excelLisner', body);
  }

  /** GET /api/cashierReportController/finalCardTot */
  getFinalCardTot(): Observable<number> {
    return this.http.get<number>('/api/cashierReportController/finalCardTot');
  }

  /** GET /api/cashierReportController/finalCashTot */
  getFinalCashTot(): Observable<number> {
    return this.http.get<number>('/api/cashierReportController/finalCashTot');
  }

  /** GET /api/cashierReportController/finalChequeTot */
  getFinalChequeTot(): Observable<number> {
    return this.http.get<number>('/api/cashierReportController/finalChequeTot');
  }

  /** GET /api/cashierReportController/finalCreditTot */
  getFinalCreditTot(): Observable<number> {
    return this.http.get<number>('/api/cashierReportController/finalCreditTot');
  }

  /** GET /api/cashierReportController/finalSlipTot */
  getFinalSlipTot(): Observable<number> {
    return this.http.get<number>('/api/cashierReportController/finalSlipTot');
  }

  /** GET /api/cashierReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/cashierReportController/fromDate');
  }

  /** POST /api/cashierReportController/navigateToAllCashierReportUsingReciptNo */
  navigateToAllCashierReportUsingReciptNo(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToAllCashierReportUsingReciptNo', null);
  }

  /** POST /api/cashierReportController/navigateToAllCashierSummary */
  navigateToAllCashierSummary(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToAllCashierSummary', null);
  }

  /** POST /api/cashierReportController/navigateToBillTypeSummery */
  navigateToBillTypeSummery(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToBillTypeSummery', null);
  }

  /** POST /api/cashierReportController/navigateToCashierReport */
  navigateToCashierReport(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToCashierReport', null);
  }

  /** POST /api/cashierReportController/navigateToDayEndSummary */
  navigateToDayEndSummary(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToDayEndSummary', null);
  }

  /** POST /api/cashierReportController/navigateToDepartmentAllCashierReport */
  navigateToDepartmentAllCashierReport(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToDepartmentAllCashierReport', null);
  }

  /** POST /api/cashierReportController/navigateToOpdAnalytics */
  navigateToOpdAnalytics(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToOpdAnalytics', null);
  }

  /** POST /api/cashierReportController/navigateToOpdBillReport */
  navigateToOpdBillReport(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToOpdBillReport', null);
  }

  /** POST /api/cashierReportController/navigateToOpdSearchUserBills */
  navigateToOpdSearchUserBills(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToOpdSearchUserBills', null);
  }

  /** POST /api/cashierReportController/navigateToReportCashierDetailedUserByBillType */
  navigateToReportCashierDetailedUserByBillType(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToReportCashierDetailedUserByBillType', null);
  }

  /** POST /api/cashierReportController/navigateToReportCashierItemCountByUser */
  navigateToReportCashierItemCountByUser(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToReportCashierItemCountByUser', null);
  }

  /** POST /api/cashierReportController/navigateToReportCashierSummeryAllTotalOnlyWithoutPro */
  navigateToReportCashierSummeryAllTotalOnlyWithoutPro(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToReportCashierSummeryAllTotalOnlyWithoutPro', null);
  }

  /** POST /api/cashierReportController/navigateToReportIncomeWithoutCreditByInstitution */
  navigateToReportIncomeWithoutCreditByInstitution(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToReportIncomeWithoutCreditByInstitution', null);
  }

  /** POST /api/cashierReportController/navigateToReportOpdBillPaymentSheame */
  navigateToReportOpdBillPaymentSheame(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToReportOpdBillPaymentSheame', null);
  }

  /** POST /api/cashierReportController/navigateToReportOpdBillsForVat */
  navigateToReportOpdBillsForVat(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToReportOpdBillsForVat', null);
  }

  /** POST /api/cashierReportController/navigateToShiftEndSummary */
  navigateToShiftEndSummary(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/navigateToShiftEndSummary', null);
  }

  /** POST /api/cashierReportController/recreteModal */
  recreteModal(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/recreteModal', null);
  }

  /** POST /api/cashierReportController/recreteModal2 */
  recreteModal2(): Observable<void> {
    return this.http.post<void>('/api/cashierReportController/recreteModal2', null);
  }

  /** GET /api/cashierReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/cashierReportController/toDate');
  }
}
