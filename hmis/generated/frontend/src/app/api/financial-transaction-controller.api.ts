// Typed client of the REST endpoints that replace the JSF backing bean `financialTransactionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FinancialTransactionControllerFillMyCompletedShiftsRequest, FinancialTransactionControllerFillMyShiftsRequest, FinancialTransactionControllerFillMyUncompletedShiftsRequest, FinancialTransactionControllerFundTransferDenominationTransactionsView, FinancialTransactionControllerListShiftStartBillsRequest, FinancialTransactionControllerLoggedUserDrawerView, FinancialTransactionControllerProcessMyServiceDepartmentRevenueReportByPeriodRequest, FinancialTransactionControllerRecordAndSettleShiftShortageRequest, FinancialTransactionControllerSettleHandoverProofMissingBillRequest, FinancialTransactionControllerSettleShiftShortageBillRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class FinancialTransactionControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/financialTransactionController/acceptHandoverBillAndWriteToCashbook */
  acceptHandoverBillAndWriteToCashbook(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/acceptHandoverBillAndWriteToCashbook', null);
  }

  /** POST /api/financialTransactionController/addMissingBackwordReferancesForShiftStartBills */
  addMissingBackwordReferancesForShiftStartBills(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/addMissingBackwordReferancesForShiftStartBills', null);
  }

  /** POST /api/financialTransactionController/addMissingBillTimeData */
  addMissingBillTimeData(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/addMissingBillTimeData', null);
  }

  /** POST /api/financialTransactionController/calculateHandoverAcceptSelectSelectedTotal */
  calculateHandoverAcceptSelectSelectedTotal(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/calculateHandoverAcceptSelectSelectedTotal', null);
  }

  /** POST /api/financialTransactionController/cancelFundTransferBill */
  cancelFundTransferBill(body: string): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/cancelFundTransferBill', body);
  }

  /** POST /api/financialTransactionController/cancelShiftShortageBill */
  cancelShiftShortageBill(body: string): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/cancelShiftShortageBill', body);
  }

  /** GET /api/financialTransactionController/cashbookDate */
  getCashbookDate(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/cashbookDate');
  }

  /** GET /api/financialTransactionController/cashbookDates */
  getCashbookDates(): Observable<string[]> {
    return this.http.get<string[]>('/api/financialTransactionController/cashbookDates');
  }

  /** GET /api/financialTransactionController/cashbookDepartments */
  getCashbookDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/financialTransactionController/cashbookDepartments');
  }

  /** POST /api/financialTransactionController/declineFundTransferBill */
  declineFundTransferBill(body: string): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/declineFundTransferBill', body);
  }

  /** POST /api/financialTransactionController/fillAllActiveShifts */
  fillAllActiveShifts(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/fillAllActiveShifts', null);
  }

  /** POST /api/financialTransactionController/fillFundTransferRequestsForMe */
  fillFundTransferRequestsForMe(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/fillFundTransferRequestsForMe', null);
  }

  /** POST /api/financialTransactionController/fillMyCompletedShifts */
  fillMyCompletedShifts(body: FinancialTransactionControllerFillMyCompletedShiftsRequest): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/fillMyCompletedShifts', body);
  }

  /** POST /api/financialTransactionController/fillMyShifts */
  fillMyShifts(body: FinancialTransactionControllerFillMyShiftsRequest): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/fillMyShifts', body);
  }

  /** POST /api/financialTransactionController/fillMyUncompletedShifts */
  fillMyUncompletedShifts(body: FinancialTransactionControllerFillMyUncompletedShiftsRequest): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/fillMyUncompletedShifts', body);
  }

  /** GET /api/financialTransactionController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/fromDate');
  }

  /** GET /api/financialTransactionController/fundTransferCancellationReason */
  getFundTransferCancellationReason(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/fundTransferCancellationReason');
  }

  /** GET /api/financialTransactionController/fundTransferDeclineReason */
  getFundTransferDeclineReason(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/fundTransferDeclineReason');
  }

  /** GET /api/financialTransactionController/fundTransferDenominationTotal */
  getFundTransferDenominationTotal(): Observable<number> {
    return this.http.get<number>('/api/financialTransactionController/fundTransferDenominationTotal');
  }

  /** GET /api/financialTransactionController/fundTransferDenominationTransactions */
  getFundTransferDenominationTransactions(): Observable<FinancialTransactionControllerFundTransferDenominationTransactionsView[]> {
    return this.http.get<FinancialTransactionControllerFundTransferDenominationTransactionsView[]>('/api/financialTransactionController/fundTransferDenominationTransactions');
  }

  /** GET /api/financialTransactionController/handoverAcceptSelectSelectedTotal */
  getHandoverAcceptSelectSelectedTotal(): Observable<number> {
    return this.http.get<number>('/api/financialTransactionController/handoverAcceptSelectSelectedTotal');
  }

  /** GET /api/financialTransactionController/handoverAcceptSelectTotalValue */
  getHandoverAcceptSelectTotalValue(): Observable<number> {
    return this.http.get<number>('/api/financialTransactionController/handoverAcceptSelectTotalValue');
  }

  /** POST /api/financialTransactionController/listShiftStartBills */
  listShiftStartBills(body: FinancialTransactionControllerListShiftStartBillsRequest): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/listShiftStartBills', body);
  }

  /** GET /api/financialTransactionController/loggedUserDrawer */
  getLoggedUserDrawer(): Observable<FinancialTransactionControllerLoggedUserDrawerView> {
    return this.http.get<FinancialTransactionControllerLoggedUserDrawerView>('/api/financialTransactionController/loggedUserDrawer');
  }

  /** GET /api/financialTransactionController/myFloatInsFromDate */
  getMyFloatInsFromDate(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/myFloatInsFromDate');
  }

  /** GET /api/financialTransactionController/myFloatInsToDate */
  getMyFloatInsToDate(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/myFloatInsToDate');
  }

  /** GET /api/financialTransactionController/myFloatOutsFromDate */
  getMyFloatOutsFromDate(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/myFloatOutsFromDate');
  }

  /** GET /api/financialTransactionController/myFloatOutsToDate */
  getMyFloatOutsToDate(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/myFloatOutsToDate');
  }

  /** GET /api/financialTransactionController/myFloatRequestsFromDate */
  getMyFloatRequestsFromDate(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/myFloatRequestsFromDate');
  }

  /** GET /api/financialTransactionController/myFloatRequestsToDate */
  getMyFloatRequestsToDate(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/myFloatRequestsToDate');
  }

  /** POST /api/financialTransactionController/navigateBackToMyFloatIns */
  navigateBackToMyFloatIns(body: string): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateBackToMyFloatIns', body);
  }

  /** POST /api/financialTransactionController/navigateBackToMyFloatOuts */
  navigateBackToMyFloatOuts(body: string): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateBackToMyFloatOuts', body);
  }

  /** POST /api/financialTransactionController/navigateBackToPaymentHandoverAccept */
  navigateBackToPaymentHandoverAccept(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateBackToPaymentHandoverAccept', null);
  }

  /** POST /api/financialTransactionController/navigateBackToPaymentHandoverCreate */
  navigateBackToPaymentHandoverCreate(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateBackToPaymentHandoverCreate', null);
  }

  /** POST /api/financialTransactionController/navigateToActiveShiftsReport */
  navigateToActiveShiftsReport(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToActiveShiftsReport', null);
  }

  /** POST /api/financialTransactionController/navigateToCashierShiftBillSearch */
  navigateToCashierShiftBillSearch(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToCashierShiftBillSearch', null);
  }

  /** POST /api/financialTransactionController/navigateToCashierShiftBillSearchWithTodayResults */
  navigateToCashierShiftBillSearchWithTodayResults(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToCashierShiftBillSearchWithTodayResults', null);
  }

  /** POST /api/financialTransactionController/navigateToCashierSummary */
  navigateToCashierSummary(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToCashierSummary', null);
  }

  /** POST /api/financialTransactionController/navigateToCashierSummaryBreakdown */
  navigateToCashierSummaryBreakdown(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToCashierSummaryBreakdown', null);
  }

  /** POST /api/financialTransactionController/navigateToCreateNewFundWithdrawalBill */
  navigateToCreateNewFundWithdrawalBill(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToCreateNewFundWithdrawalBill', null);
  }

  /** POST /api/financialTransactionController/navigateToCreateNewInitialFundBill */
  navigateToCreateNewInitialFundBill(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToCreateNewInitialFundBill', null);
  }

  /** POST /api/financialTransactionController/navigateToCreateShiftEndSummaryBillForHandover */
  navigateToCreateShiftEndSummaryBillForHandover(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToCreateShiftEndSummaryBillForHandover', null);
  }

  /** POST /api/financialTransactionController/navigateToDayEndReport */
  navigateToDayEndReport(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToDayEndReport', null);
  }

  /** POST /api/financialTransactionController/navigateToDayEndSummary */
  navigateToDayEndSummary(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToDayEndSummary', null);
  }

  /** POST /api/financialTransactionController/navigateToFinancialTransactionIndex */
  navigateToFinancialTransactionIndex(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToFinancialTransactionIndex', null);
  }

  /** POST /api/financialTransactionController/navigateToFundDepositBill */
  navigateToFundDepositBill(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToFundDepositBill', null);
  }

  /** POST /api/financialTransactionController/navigateToFundTransferBill */
  navigateToFundTransferBill(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToFundTransferBill', null);
  }

  /** POST /api/financialTransactionController/navigateToFundTransferReport */
  navigateToFundTransferReport(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToFundTransferReport', null);
  }

  /** POST /api/financialTransactionController/navigateToFundTransferRequestBill */
  navigateToFundTransferRequestBill(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToFundTransferRequestBill', null);
  }

  /** POST /api/financialTransactionController/navigateToFundTransferRequestsForMe */
  navigateToFundTransferRequestsForMe(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToFundTransferRequestsForMe', null);
  }

  /** POST /api/financialTransactionController/navigateToHandoverAcceptBillReprintFromReport */
  navigateToHandoverAcceptBillReprintFromReport(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToHandoverAcceptBillReprintFromReport', null);
  }

  /** POST /api/financialTransactionController/navigateToHandoverCreateBill */
  navigateToHandoverCreateBill(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToHandoverCreateBill', null);
  }

  /** POST /api/financialTransactionController/navigateToHandoverCreateBillForCurrentShift */
  navigateToHandoverCreateBillForCurrentShift(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToHandoverCreateBillForCurrentShift', null);
  }

  /** POST /api/financialTransactionController/navigateToHandoverCreateBillForSelectedPeriod */
  navigateToHandoverCreateBillForSelectedPeriod(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToHandoverCreateBillForSelectedPeriod', null);
  }

  /** POST /api/financialTransactionController/navigateToHandoverCreationPrintDetails */
  navigateToHandoverCreationPrintDetails(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToHandoverCreationPrintDetails', null);
  }

  /** POST /api/financialTransactionController/navigateToHandoverCreationPrintSummary */
  navigateToHandoverCreationPrintSummary(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToHandoverCreationPrintSummary', null);
  }

  /** POST /api/financialTransactionController/navigateToHandoverView */
  navigateToHandoverView(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToHandoverView', null);
  }

  /** POST /api/financialTransactionController/navigateToHandoverViewPrintDetails */
  navigateToHandoverViewPrintDetails(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToHandoverViewPrintDetails', null);
  }

  /** POST /api/financialTransactionController/navigateToHandoverViewPrintSummary */
  navigateToHandoverViewPrintSummary(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToHandoverViewPrintSummary', null);
  }

  /** POST /api/financialTransactionController/navigateToListShiftEndSummaries */
  navigateToListShiftEndSummaries(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToListShiftEndSummaries', null);
  }

  /** POST /api/financialTransactionController/navigateToMyCashierSummary */
  navigateToMyCashierSummary(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToMyCashierSummary', null);
  }

  /** POST /api/financialTransactionController/navigateToMyDrawer */
  navigateToMyDrawer(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToMyDrawer', null);
  }

  /** POST /api/financialTransactionController/navigateToMyFundTransferBillsIn */
  navigateToMyFundTransferBillsIn(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToMyFundTransferBillsIn', null);
  }

  /** POST /api/financialTransactionController/navigateToMyFundTransferBillsOut */
  navigateToMyFundTransferBillsOut(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToMyFundTransferBillsOut', null);
  }

  /** POST /api/financialTransactionController/navigateToMyFundTransferReport */
  navigateToMyFundTransferReport(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToMyFundTransferReport', null);
  }

  /** POST /api/financialTransactionController/navigateToMyFundTransferRequests */
  navigateToMyFundTransferRequests(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToMyFundTransferRequests', null);
  }

  /** POST /api/financialTransactionController/navigateToMyHandovers */
  navigateToMyHandovers(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToMyHandovers', null);
  }

  /** POST /api/financialTransactionController/navigateToMyServiceDepartmentRevenueReportByPeriod */
  navigateToMyServiceDepartmentRevenueReportByPeriod(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToMyServiceDepartmentRevenueReportByPeriod', null);
  }

  /** POST /api/financialTransactionController/navigateToMyShifts */
  navigateToMyShifts(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToMyShifts', null);
  }

  /** POST /api/financialTransactionController/navigateToNewExpenseBill */
  navigateToNewExpenseBill(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToNewExpenseBill', null);
  }

  /** POST /api/financialTransactionController/navigateToNewIncomeBill */
  navigateToNewIncomeBill(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToNewIncomeBill', null);
  }

  /** POST /api/financialTransactionController/navigateToPaymentManagement */
  navigateToPaymentManagement(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToPaymentManagement', null);
  }

  /** POST /api/financialTransactionController/navigateToPaymentRecording */
  navigateToPaymentRecording(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToPaymentRecording', null);
  }

  /** POST /api/financialTransactionController/navigateToReceiveHandoverBillsForMe */
  navigateToReceiveHandoverBillsForMe(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToReceiveHandoverBillsForMe', null);
  }

  /** POST /api/financialTransactionController/navigateToReceiveNewHandoverBill */
  navigateToReceiveNewHandoverBill(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToReceiveNewHandoverBill', null);
  }

  /** POST /api/financialTransactionController/navigateToRecordShiftEndCash */
  navigateToRecordShiftEndCash(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToRecordShiftEndCash', null);
  }

  /** POST /api/financialTransactionController/navigateToRecordShiftExcess */
  navigateToRecordShiftExcess(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToRecordShiftExcess', null);
  }

  /** POST /api/financialTransactionController/navigateToRecordShiftShortage */
  navigateToRecordShiftShortage(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToRecordShiftShortage', null);
  }

  /** POST /api/financialTransactionController/navigateToSettleShiftShortageBill */
  navigateToSettleShiftShortageBill(body: string): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToSettleShiftShortageBill', body);
  }

  /** POST /api/financialTransactionController/navigateToTraceIncomeExpenseBills */
  navigateToTraceIncomeExpenseBills(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToTraceIncomeExpenseBills', null);
  }

  /** POST /api/financialTransactionController/navigateToTransferPaymentMethod */
  navigateToTransferPaymentMethod(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/navigateToTransferPaymentMethod', null);
  }

  /** POST /api/financialTransactionController/processMyServiceDepartmentRevenueReportByPeriod */
  processMyServiceDepartmentRevenueReportByPeriod(body: FinancialTransactionControllerProcessMyServiceDepartmentRevenueReportByPeriodRequest): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/processMyServiceDepartmentRevenueReportByPeriod', body);
  }

  /** POST /api/financialTransactionController/processShiftEndReport */
  processShiftEndReport(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/processShiftEndReport', null);
  }

  /** POST /api/financialTransactionController/processShiftEndReportOpdCategory */
  processShiftEndReportOpdCategory(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/processShiftEndReportOpdCategory', null);
  }

  /** POST /api/financialTransactionController/processShiftEndReportOpdItem */
  processShiftEndReportOpdItem(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/processShiftEndReportOpdItem', null);
  }

  /** POST /api/financialTransactionController/recordAndSettleShiftShortage */
  recordAndSettleShiftShortage(body: FinancialTransactionControllerRecordAndSettleShiftShortageRequest): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/recordAndSettleShiftShortage', body);
  }

  /** POST /api/financialTransactionController/refreshCashNetTotalForMenu */
  refreshCashNetTotalForMenu(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/refreshCashNetTotalForMenu', null);
  }

  /** POST /api/financialTransactionController/rejectToReceiveHandoverBill */
  rejectToReceiveHandoverBill(): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/rejectToReceiveHandoverBill', null);
  }

  /** GET /api/financialTransactionController/selectedPaymentMethod */
  getSelectedPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/financialTransactionController/selectedPaymentMethod');
  }

  /** POST /api/financialTransactionController/settleHandoverProofMissingBill */
  settleHandoverProofMissingBill(body: FinancialTransactionControllerSettleHandoverProofMissingBillRequest): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/settleHandoverProofMissingBill', body);
  }

  /** POST /api/financialTransactionController/settleShiftShortageBill */
  settleShiftShortageBill(body: FinancialTransactionControllerSettleShiftShortageBillRequest): Observable<void> {
    return this.http.post<void>('/api/financialTransactionController/settleShiftShortageBill', body);
  }

  /** GET /api/financialTransactionController/shortageCancellationComment */
  getShortageCancellationComment(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/shortageCancellationComment');
  }

  /** GET /api/financialTransactionController/shortageOutstanding */
  getShortageOutstanding(): Observable<number> {
    return this.http.get<number>('/api/financialTransactionController/shortageOutstanding');
  }

  /** GET /api/financialTransactionController/shortageSettledSoFar */
  getShortageSettledSoFar(): Observable<number> {
    return this.http.get<number>('/api/financialTransactionController/shortageSettledSoFar');
  }

  /** GET /api/financialTransactionController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/financialTransactionController/toDate');
  }

  /** GET /api/financialTransactionController/totalCashFund */
  getTotalCashFund(): Observable<number> {
    return this.http.get<number>('/api/financialTransactionController/totalCashFund');
  }
}
