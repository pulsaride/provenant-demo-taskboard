// Typed client of the REST endpoints that replace the JSF backing bean `searchController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillClassType, BillType, BillTypeAtomic, PaymentMethod, SearchControllerAddToStockRequest, SearchControllerBillListReportDtosView, SearchControllerCashierPreBillSearchDtosView, SearchControllerCreateChannelDueBillFeeByAgentRequest, SearchControllerCreateCreditBillsWithPharmacyBillRequest, SearchControllerCreateDisposalIssueTableToApproveRequest, SearchControllerCreateDisposalIssueTableToFinalizeRequest, SearchControllerCreateDueFeeTableAllRequest, SearchControllerCreateDueFeeTableInwardAllRequest, SearchControllerCreateIssueForRequestTableToApproveRequest, SearchControllerCreateIssueForRequestTableToFinalizeRequest, SearchControllerCreatePettyApproveTableRequest, SearchControllerCreatePettyCashToApproveTableRequest, SearchControllerCreatePharmacyPaymentRequest, SearchControllerCreatePharmacyPrescriptionBillTableRequest, SearchControllerCreatePreBillsNotPaidRequest, SearchControllerCreateReceiveTableToApproveRequest, SearchControllerCreateReceiveTableToFinalizeRequest, SearchControllerCreateStorePaharmacyPaymentRequest, SearchControllerCreateStorePaymentRequest, SearchControllerCreateTableByBillTypeAllDepartmentRequest, SearchControllerCreateTableByBillTypeRequest, SearchControllerCreateTableByKeywordForPharmacyDisposalIssueRequest, SearchControllerDisposalIssueBillDtosView, SearchControllerDisposalIssueBillItemDtosView, SearchControllerFillPatientLabreportTableRequest, SearchControllerGenerateAllCashierSummaryRequest, SearchControllerGenerateMyCashierDetailedRequest, SearchControllerGenerateMyCashierSummaryRequest, SearchControllerNavigateToAddToStockBillListRequest, SearchControllerNavigateToListSingleUserBillsRequest, SearchControllerOpdSaleSummaryDtosView, SearchControllerPatientsView, SearchControllerPharmacyAdjustmentBillItemDtosView, SearchControllerPreBillSearchDtosView, SearchControllerProcessAllFinancialTransactionalBillListBySingleUserByIdsRequest, SearchControllerProcessAllFinancialTransactionalSummarybySingleUserByIdsRequest, SearchControllerReportSettledPharmacyBillsRequest, SearchControllerSearchApprovedReportsWithCancelledOrReturnedBillsRequest, SearchControllerSearchPharmacyBillsByBillTypeRequest, SearchControllerTransferRequestDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SearchControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/searchController/addToStock */
  addToStock(body: SearchControllerAddToStockRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/addToStock', body);
  }

  /** GET /api/searchController/allCashierCollectionExcludedLabels */
  getAllCashierCollectionExcludedLabels(): Observable<string> {
    return this.http.get<string>('/api/searchController/allCashierCollectionExcludedLabels');
  }

  /** GET /api/searchController/allCashierCollectionIncludedLabels */
  getAllCashierCollectionIncludedLabels(): Observable<string> {
    return this.http.get<string>('/api/searchController/allCashierCollectionIncludedLabels');
  }

  /** GET /api/searchController/amountTotal */
  getAmountTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/amountTotal');
  }

  /** GET /api/searchController/appointmentFromDate */
  getAppointmentFromDate(): Observable<string> {
    return this.http.get<string>('/api/searchController/appointmentFromDate');
  }

  /** GET /api/searchController/appointmentToDate */
  getAppointmentToDate(): Observable<string> {
    return this.http.get<string>('/api/searchController/appointmentToDate');
  }

  /** GET /api/searchController/barcodeIdLong */
  getBarcodeIdLong(): Observable<number> {
    return this.http.get<number>('/api/searchController/barcodeIdLong');
  }

  /** GET /api/searchController/billClassType */
  getBillClassType(): Observable<BillClassType> {
    return this.http.get<BillClassType>('/api/searchController/billClassType');
  }

  /** GET /api/searchController/billListReportDtos */
  getBillListReportDtos(): Observable<SearchControllerBillListReportDtosView[]> {
    return this.http.get<SearchControllerBillListReportDtosView[]>('/api/searchController/billListReportDtos');
  }

  /** GET /api/searchController/billSearchItemCode */
  getBillSearchItemCode(): Observable<string> {
    return this.http.get<string>('/api/searchController/billSearchItemCode');
  }

  /** GET /api/searchController/billSearchItemName */
  getBillSearchItemName(): Observable<string> {
    return this.http.get<string>('/api/searchController/billSearchItemName');
  }

  /** GET /api/searchController/billType */
  getBillType(): Observable<BillType> {
    return this.http.get<BillType>('/api/searchController/billType');
  }

  /** GET /api/searchController/billTypeAtomic */
  getBillTypeAtomic(): Observable<BillTypeAtomic> {
    return this.http.get<BillTypeAtomic>('/api/searchController/billTypeAtomic');
  }

  /** GET /api/searchController/bookingType */
  getBookingType(): Observable<string> {
    return this.http.get<string>('/api/searchController/bookingType');
  }

  /** POST /api/searchController/cancelIssueToUnitBills */
  cancelIssueToUnitBills(): Observable<void> {
    return this.http.post<void>('/api/searchController/cancelIssueToUnitBills', null);
  }

  /** GET /api/searchController/cardTotal */
  getCardTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/cardTotal');
  }

  /** GET /api/searchController/cashTotal */
  getCashTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/cashTotal');
  }

  /** GET /api/searchController/cashierPreBillSearchDtos */
  getCashierPreBillSearchDtos(): Observable<SearchControllerCashierPreBillSearchDtosView[]> {
    return this.http.get<SearchControllerCashierPreBillSearchDtosView[]>('/api/searchController/cashierPreBillSearchDtos');
  }

  /** GET /api/searchController/chequeTotal */
  getChequeTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/chequeTotal');
  }

  /** POST /api/searchController/clearBillList */
  clearBillList(): Observable<void> {
    return this.http.post<void>('/api/searchController/clearBillList', null);
  }

  /** POST /api/searchController/clearPharmacyAdjustmentTypes */
  clearPharmacyAdjustmentTypes(): Observable<void> {
    return this.http.post<void>('/api/searchController/clearPharmacyAdjustmentTypes', null);
  }

  /** POST /api/searchController/createChannelDueBillFeeByAgent */
  createChannelDueBillFeeByAgent(body: SearchControllerCreateChannelDueBillFeeByAgentRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createChannelDueBillFeeByAgent', body);
  }

  /** POST /api/searchController/createCreditBillsWithPharmacyBill */
  createCreditBillsWithPharmacyBill(body: SearchControllerCreateCreditBillsWithPharmacyBillRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createCreditBillsWithPharmacyBill', body);
  }

  /** POST /api/searchController/createDisposalIssueTableToApprove */
  createDisposalIssueTableToApprove(body: SearchControllerCreateDisposalIssueTableToApproveRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createDisposalIssueTableToApprove', body);
  }

  /** POST /api/searchController/createDisposalIssueTableToFinalize */
  createDisposalIssueTableToFinalize(body: SearchControllerCreateDisposalIssueTableToFinalizeRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createDisposalIssueTableToFinalize', body);
  }

  /** POST /api/searchController/createDueFeeTableAll */
  createDueFeeTableAll(body: SearchControllerCreateDueFeeTableAllRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createDueFeeTableAll', body);
  }

  /** POST /api/searchController/createDueFeeTableInwardAll */
  createDueFeeTableInwardAll(body: SearchControllerCreateDueFeeTableInwardAllRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createDueFeeTableInwardAll', body);
  }

  /** POST /api/searchController/createIssueForRequestTableToApprove */
  createIssueForRequestTableToApprove(body: SearchControllerCreateIssueForRequestTableToApproveRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createIssueForRequestTableToApprove', body);
  }

  /** POST /api/searchController/createIssueForRequestTableToFinalize */
  createIssueForRequestTableToFinalize(body: SearchControllerCreateIssueForRequestTableToFinalizeRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createIssueForRequestTableToFinalize', body);
  }

  /** POST /api/searchController/createIssuePharmacyReport */
  createIssuePharmacyReport(): Observable<void> {
    return this.http.post<void>('/api/searchController/createIssuePharmacyReport', null);
  }

  /** POST /api/searchController/createOpdBillSearch */
  createOpdBillSearch(): Observable<void> {
    return this.http.post<void>('/api/searchController/createOpdBillSearch', null);
  }

  /** POST /api/searchController/createOpdPreTable */
  createOpdPreTable(): Observable<void> {
    return this.http.post<void>('/api/searchController/createOpdPreTable', null);
  }

  /** POST /api/searchController/createPettyApproveTable */
  createPettyApproveTable(body: SearchControllerCreatePettyApproveTableRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createPettyApproveTable', body);
  }

  /** POST /api/searchController/createPettyCashToApproveTable */
  createPettyCashToApproveTable(body: SearchControllerCreatePettyCashToApproveTableRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createPettyCashToApproveTable', body);
  }

  /** POST /api/searchController/createPharmacyPayment */
  createPharmacyPayment(body: SearchControllerCreatePharmacyPaymentRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createPharmacyPayment', body);
  }

  /** POST /api/searchController/createPharmacyPrescriptionBillTable */
  createPharmacyPrescriptionBillTable(body: SearchControllerCreatePharmacyPrescriptionBillTableRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createPharmacyPrescriptionBillTable', body);
  }

  /** POST /api/searchController/createPreBillsNotPaid */
  createPreBillsNotPaid(body: SearchControllerCreatePreBillsNotPaidRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createPreBillsNotPaid', body);
  }

  /** POST /api/searchController/createReceiveTableToApprove */
  createReceiveTableToApprove(body: SearchControllerCreateReceiveTableToApproveRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createReceiveTableToApprove', body);
  }

  /** POST /api/searchController/createReceiveTableToFinalize */
  createReceiveTableToFinalize(body: SearchControllerCreateReceiveTableToFinalizeRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createReceiveTableToFinalize', body);
  }

  /** POST /api/searchController/createStorePaharmacyPayment */
  createStorePaharmacyPayment(body: SearchControllerCreateStorePaharmacyPaymentRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createStorePaharmacyPayment', body);
  }

  /** POST /api/searchController/createStorePayment */
  createStorePayment(body: SearchControllerCreateStorePaymentRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createStorePayment', body);
  }

  /** POST /api/searchController/createTableByBillType */
  createTableByBillType(body: SearchControllerCreateTableByBillTypeRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createTableByBillType', body);
  }

  /** POST /api/searchController/createTableByBillTypeAllDepartment */
  createTableByBillTypeAllDepartment(body: SearchControllerCreateTableByBillTypeAllDepartmentRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createTableByBillTypeAllDepartment', body);
  }

  /** POST /api/searchController/createTableByKeywordForPharmacyDisposalIssue */
  createTableByKeywordForPharmacyDisposalIssue(body: SearchControllerCreateTableByKeywordForPharmacyDisposalIssueRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/createTableByKeywordForPharmacyDisposalIssue', body);
  }

  /** POST /api/searchController/createWholePreBillsNotPaid */
  createWholePreBillsNotPaid(): Observable<void> {
    return this.http.post<void>('/api/searchController/createWholePreBillsNotPaid', null);
  }

  /** GET /api/searchController/currentBillId */
  getCurrentBillId(): Observable<number> {
    return this.http.get<number>('/api/searchController/currentBillId');
  }

  /** GET /api/searchController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/searchController/dateBasis');
  }

  /** GET /api/searchController/departments */
  getDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/searchController/departments');
  }

  /** GET /api/searchController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/searchController/discount');
  }

  /** GET /api/searchController/discountTotal */
  getDiscountTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/discountTotal');
  }

  /** GET /api/searchController/disposalIssueBillDtos */
  getDisposalIssueBillDtos(): Observable<SearchControllerDisposalIssueBillDtosView[]> {
    return this.http.get<SearchControllerDisposalIssueBillDtosView[]>('/api/searchController/disposalIssueBillDtos');
  }

  /** GET /api/searchController/disposalIssueBillItemDtos */
  getDisposalIssueBillItemDtos(): Observable<SearchControllerDisposalIssueBillItemDtosView[]> {
    return this.http.get<SearchControllerDisposalIssueBillItemDtosView[]>('/api/searchController/disposalIssueBillItemDtos');
  }

  /** GET /api/searchController/doneTotal */
  getDoneTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/doneTotal');
  }

  /** GET /api/searchController/dueTotal */
  getDueTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/dueTotal');
  }

  /** GET /api/searchController/endBillId */
  getEndBillId(): Observable<number> {
    return this.http.get<number>('/api/searchController/endBillId');
  }

  /** POST /api/searchController/fillAllBills */
  fillAllBills(): Observable<void> {
    return this.http.post<void>('/api/searchController/fillAllBills', null);
  }

  /** POST /api/searchController/fillPatientLabreportTable */
  fillPatientLabreportTable(body: SearchControllerFillPatientLabreportTableRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/fillPatientLabreportTable', body);
  }

  /** POST /api/searchController/fillUserPatientReportMobile */
  fillUserPatientReportMobile(): Observable<void> {
    return this.http.post<void>('/api/searchController/fillUserPatientReportMobile', null);
  }

  /** POST /api/searchController/fillUserPatientReportWeb */
  fillUserPatientReportWeb(): Observable<void> {
    return this.http.post<void>('/api/searchController/fillUserPatientReportWeb', null);
  }

  /** GET /api/searchController/filterChannelBillsByAppointmentDate */
  getFilterChannelBillsByAppointmentDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/searchController/filterChannelBillsByAppointmentDate');
  }

  /** GET /api/searchController/filterChannelBillsByBilledDate */
  getFilterChannelBillsByBilledDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/searchController/filterChannelBillsByBilledDate');
  }

  /** GET /api/searchController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/searchController/fromDate');
  }

  /** POST /api/searchController/generateAllCashierSummary */
  generateAllCashierSummary(body: SearchControllerGenerateAllCashierSummaryRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/generateAllCashierSummary', body);
  }

  /** POST /api/searchController/generateMyCashierDetailed */
  generateMyCashierDetailed(body: SearchControllerGenerateMyCashierDetailedRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/generateMyCashierDetailed', body);
  }

  /** POST /api/searchController/generateMyCashierSummary */
  generateMyCashierSummary(body: SearchControllerGenerateMyCashierSummaryRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/generateMyCashierSummary', body);
  }

  /** GET /api/searchController/grossTotal */
  getGrossTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/grossTotal');
  }

  /** GET /api/searchController/hosTotal */
  getHosTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/hosTotal');
  }

  /** GET /api/searchController/inwardBillSearchMaxResults */
  getInwardBillSearchMaxResults(): Observable<number> {
    return this.http.get<number>('/api/searchController/inwardBillSearchMaxResults');
  }

  /** POST /api/searchController/listBillFees */
  listBillFees(): Observable<void> {
    return this.http.post<void>('/api/searchController/listBillFees', null);
  }

  /** POST /api/searchController/listBillItems */
  listBillItems(): Observable<void> {
    return this.http.post<void>('/api/searchController/listBillItems', null);
  }

  /** POST /api/searchController/listPatientInvestigations */
  listPatientInvestigations(): Observable<void> {
    return this.http.post<void>('/api/searchController/listPatientInvestigations', null);
  }

  /** POST /api/searchController/listPharmaceuticalBillItems */
  listPharmaceuticalBillItems(): Observable<void> {
    return this.http.post<void>('/api/searchController/listPharmaceuticalBillItems', null);
  }

  /** POST /api/searchController/listnerBillTypeChange */
  listnerBillTypeChange(): Observable<void> {
    return this.http.post<void>('/api/searchController/listnerBillTypeChange', null);
  }

  /** POST /api/searchController/makeListNull */
  makeListNull(): Observable<void> {
    return this.http.post<void>('/api/searchController/makeListNull', null);
  }

  /** POST /api/searchController/makeListNull2 */
  makeListNull2(): Observable<void> {
    return this.http.post<void>('/api/searchController/makeListNull2', null);
  }

  /** POST /api/searchController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/searchController/makeNull', null);
  }

  /** GET /api/searchController/maxDate */
  getMaxDate(): Observable<string> {
    return this.http.get<string>('/api/searchController/maxDate');
  }

  /** GET /api/searchController/maxResult */
  getMaxResult(): Observable<number> {
    return this.http.get<number>('/api/searchController/maxResult');
  }

  /** GET /api/searchController/methodType */
  getMethodType(): Observable<string> {
    return this.http.get<string>('/api/searchController/methodType');
  }

  /** GET /api/searchController/mrnNo */
  getMrnNo(): Observable<string> {
    return this.http.get<string>('/api/searchController/mrnNo');
  }

  /** POST /api/searchController/navigatToAllCashierSummary */
  navigatToAllCashierSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigatToAllCashierSummary', null);
  }

  /** POST /api/searchController/navigatToCashierDetails */
  navigatToCashierDetails(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigatToCashierDetails', null);
  }

  /** POST /api/searchController/navigatToCashierSummary */
  navigatToCashierSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigatToCashierSummary', null);
  }

  /** POST /api/searchController/navigatToDepartmentRevenueReport */
  navigatToDepartmentRevenueReport(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigatToDepartmentRevenueReport', null);
  }

  /** POST /api/searchController/navigatToReportDoctorPaymentOpd */
  navigatToReportDoctorPaymentOpd(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigatToReportDoctorPaymentOpd', null);
  }

  /** POST /api/searchController/navigatToReportDoctorPaymentOpdByBill */
  navigatToReportDoctorPaymentOpdByBill(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigatToReportDoctorPaymentOpdByBill', null);
  }

  /** POST /api/searchController/navigatToStaffWelfareBills */
  navigatToStaffWelfareBills(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigatToStaffWelfareBills', null);
  }

  /** POST /api/searchController/navigatToTotalCashierSummary */
  navigatToTotalCashierSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigatToTotalCashierSummary', null);
  }

  /** POST /api/searchController/navigatToopdSearchProfessionalPaymentDue1 */
  navigatToopdSearchProfessionalPaymentDue1(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigatToopdSearchProfessionalPaymentDue1', null);
  }

  /** POST /api/searchController/navigateToAddToStockBillList */
  navigateToAddToStockBillList(body: SearchControllerNavigateToAddToStockBillListRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToAddToStockBillList', body);
  }

  /** POST /api/searchController/navigateToAllCashierHandovers */
  navigateToAllCashierHandovers(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToAllCashierHandovers', null);
  }

  /** POST /api/searchController/navigateToAllFinancialTransactionSummary */
  navigateToAllFinancialTransactionSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToAllFinancialTransactionSummary', null);
  }

  /** POST /api/searchController/navigateToAllFinancialTransactionSummaryCashier */
  navigateToAllFinancialTransactionSummaryCashier(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToAllFinancialTransactionSummaryCashier', null);
  }

  /** POST /api/searchController/navigateToAnalytics */
  navigateToAnalytics(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToAnalytics', null);
  }

  /** POST /api/searchController/navigateToApproveRequests */
  navigateToApproveRequests(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToApproveRequests', null);
  }

  /** POST /api/searchController/navigateToBillCountList */
  navigateToBillCountList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToBillCountList', null);
  }

  /** POST /api/searchController/navigateToBillFeeList */
  navigateToBillFeeList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToBillFeeList', null);
  }

  /** POST /api/searchController/navigateToBillItemList */
  navigateToBillItemList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToBillItemList', null);
  }

  /** POST /api/searchController/navigateToBillList */
  navigateToBillList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToBillList', null);
  }

  /** POST /api/searchController/navigateToBillPaymentList */
  navigateToBillPaymentList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToBillPaymentList', null);
  }

  /** POST /api/searchController/navigateToBillTypeList */
  navigateToBillTypeList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToBillTypeList', null);
  }

  /** POST /api/searchController/navigateToCancelPurchaseOrder */
  navigateToCancelPurchaseOrder(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToCancelPurchaseOrder', null);
  }

  /** POST /api/searchController/navigateToCancellationBillList */
  navigateToCancellationBillList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToCancellationBillList', null);
  }

  /** POST /api/searchController/navigateToChannelIncomeReport */
  navigateToChannelIncomeReport(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToChannelIncomeReport', null);
  }

  /** POST /api/searchController/navigateToChannellingPaymentBillFeeList */
  navigateToChannellingPaymentBillFeeList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToChannellingPaymentBillFeeList', null);
  }

  /** POST /api/searchController/navigateToChannellingPaymentBillList */
  navigateToChannellingPaymentBillList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToChannellingPaymentBillList', null);
  }

  /** POST /api/searchController/navigateToCombinedItemizedServiceSummary */
  navigateToCombinedItemizedServiceSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToCombinedItemizedServiceSummary', null);
  }

  /** POST /api/searchController/navigateToCreditInvoiceDispatch */
  navigateToCreditInvoiceDispatch(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToCreditInvoiceDispatch', null);
  }

  /** POST /api/searchController/navigateToDailyReturn */
  navigateToDailyReturn(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToDailyReturn', null);
  }

  /** POST /api/searchController/navigateToDueAge */
  navigateToDueAge(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToDueAge', null);
  }

  /** POST /api/searchController/navigateToDueAgeCreditCompany */
  navigateToDueAgeCreditCompany(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToDueAgeCreditCompany', null);
  }

  /** POST /api/searchController/navigateToDueAgeDetail */
  navigateToDueAgeDetail(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToDueAgeDetail', null);
  }

  /** POST /api/searchController/navigateToDueSearch */
  navigateToDueSearch(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToDueSearch', null);
  }

  /** POST /api/searchController/navigateToDueSearchCreditCompany */
  navigateToDueSearchCreditCompany(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToDueSearchCreditCompany', null);
  }

  /** POST /api/searchController/navigateToFailedSmsList */
  navigateToFailedSmsList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToFailedSmsList', null);
  }

  /** POST /api/searchController/navigateToFinancialTransactionSummaryByDepartment */
  navigateToFinancialTransactionSummaryByDepartment(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToFinancialTransactionSummaryByDepartment', null);
  }

  /** POST /api/searchController/navigateToFinancialTransactionSummaryByUserPayment */
  navigateToFinancialTransactionSummaryByUserPayment(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToFinancialTransactionSummaryByUserPayment', null);
  }

  /** POST /api/searchController/navigateToFinancialTransactionSummaryByUsers */
  navigateToFinancialTransactionSummaryByUsers(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToFinancialTransactionSummaryByUsers', null);
  }

  /** POST /api/searchController/navigateToFinancialTransactionSummaryPaymentMethod */
  navigateToFinancialTransactionSummaryPaymentMethod(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToFinancialTransactionSummaryPaymentMethod', null);
  }

  /** POST /api/searchController/navigateToGeneralCreditBillList */
  navigateToGeneralCreditBillList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToGeneralCreditBillList', null);
  }

  /** POST /api/searchController/navigateToGrnListToApprove */
  navigateToGrnListToApprove(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToGrnListToApprove', null);
  }

  /** POST /api/searchController/navigateToGrnListToFinalize */
  navigateToGrnListToFinalize(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToGrnListToFinalize', null);
  }

  /** POST /api/searchController/navigateToIncomeBreakdownByCategoryOpd */
  navigateToIncomeBreakdownByCategoryOpd(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToIncomeBreakdownByCategoryOpd', null);
  }

  /** POST /api/searchController/navigateToInpatientDirectIssuesByBill */
  navigateToInpatientDirectIssuesByBill(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToInpatientDirectIssuesByBill', null);
  }

  /** POST /api/searchController/navigateToIssueForRequestListToApprove */
  navigateToIssueForRequestListToApprove(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToIssueForRequestListToApprove', null);
  }

  /** POST /api/searchController/navigateToIssueForRequestListToFinalize */
  navigateToIssueForRequestListToFinalize(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToIssueForRequestListToFinalize', null);
  }

  /** POST /api/searchController/navigateToItemizedSaleReportOpd */
  navigateToItemizedSaleReportOpd(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToItemizedSaleReportOpd', null);
  }

  /** POST /api/searchController/navigateToItemizedSaleSummary */
  navigateToItemizedSaleSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToItemizedSaleSummary', null);
  }

  /** POST /api/searchController/navigateToLabAnalytics */
  navigateToLabAnalytics(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToLabAnalytics', null);
  }

  /** POST /api/searchController/navigateToLabReportSearch */
  navigateToLabReportSearch(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToLabReportSearch', null);
  }

  /** POST /api/searchController/navigateToListAllDrawers */
  navigateToListAllDrawers(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToListAllDrawers', null);
  }

  /** POST /api/searchController/navigateToListBillsWithErrors */
  navigateToListBillsWithErrors(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToListBillsWithErrors', null);
  }

  /** POST /api/searchController/navigateToListCashBookEntry */
  navigateToListCashBookEntry(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToListCashBookEntry', null);
  }

  /** POST /api/searchController/navigateToListCashBookEntryDepartmentSummary */
  navigateToListCashBookEntryDepartmentSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToListCashBookEntryDepartmentSummary', null);
  }

  /** POST /api/searchController/navigateToListCashBookEntryInstitutionSummary */
  navigateToListCashBookEntryInstitutionSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToListCashBookEntryInstitutionSummary', null);
  }

  /** POST /api/searchController/navigateToListCashBookEntrySiteSummary */
  navigateToListCashBookEntrySiteSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToListCashBookEntrySiteSummary', null);
  }

  /** POST /api/searchController/navigateToListOtherInstitutionBills */
  navigateToListOtherInstitutionBills(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToListOtherInstitutionBills', null);
  }

  /** POST /api/searchController/navigateToListPurchaseOrdersToReceiveDto */
  navigateToListPurchaseOrdersToReceiveDto(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToListPurchaseOrdersToReceiveDto', null);
  }

  /** POST /api/searchController/navigateToListSingleUserBills */
  navigateToListSingleUserBills(body: SearchControllerNavigateToListSingleUserBillsRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToListSingleUserBills', body);
  }

  /** POST /api/searchController/navigateToMyDepartmentAllCashierSummary */
  navigateToMyDepartmentAllCashierSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToMyDepartmentAllCashierSummary', null);
  }

  /** POST /api/searchController/navigateToMyProfessionalPayments */
  navigateToMyProfessionalPayments(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToMyProfessionalPayments', null);
  }

  /** POST /api/searchController/navigateToOpdBillList */
  navigateToOpdBillList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToOpdBillList', null);
  }

  /** POST /api/searchController/navigateToOpdPaymentBillFeeList */
  navigateToOpdPaymentBillFeeList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToOpdPaymentBillFeeList', null);
  }

  /** POST /api/searchController/navigateToOpdPaymentBillList */
  navigateToOpdPaymentBillList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToOpdPaymentBillList', null);
  }

  /** POST /api/searchController/navigateToOpdSaleReport */
  navigateToOpdSaleReport(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToOpdSaleReport', null);
  }

  /** POST /api/searchController/navigateToOpdSummaryByItem */
  navigateToOpdSummaryByItem(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToOpdSummaryByItem', null);
  }

  /** POST /api/searchController/navigateToOptimizedItemizedSaleSummary */
  navigateToOptimizedItemizedSaleSummary(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToOptimizedItemizedSaleSummary', null);
  }

  /** POST /api/searchController/navigateToPackageReport */
  navigateToPackageReport(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPackageReport', null);
  }

  /** POST /api/searchController/navigateToPatientAcceptPayment */
  navigateToPatientAcceptPayment(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPatientAcceptPayment', null);
  }

  /** POST /api/searchController/navigateToPatientInvestigationList */
  navigateToPatientInvestigationList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPatientInvestigationList', null);
  }

  /** POST /api/searchController/navigateToPatientLabReports */
  navigateToPatientLabReports(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPatientLabReports', null);
  }

  /** POST /api/searchController/navigateToPatientReportSearch */
  navigateToPatientReportSearch(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPatientReportSearch', null);
  }

  /** POST /api/searchController/navigateToPaymentSettlement */
  navigateToPaymentSettlement(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPaymentSettlement', null);
  }

  /** POST /api/searchController/navigateToPettyCashBillApprove */
  navigateToPettyCashBillApprove(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPettyCashBillApprove', null);
  }

  /** POST /api/searchController/navigateToPettyCashCancelBillApprove */
  navigateToPettyCashCancelBillApprove(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPettyCashCancelBillApprove', null);
  }

  /** POST /api/searchController/navigateToPharmaceuticalBillItemList */
  navigateToPharmaceuticalBillItemList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPharmaceuticalBillItemList', null);
  }

  /** POST /api/searchController/navigateToPharmacyAdjustmentBillItemSearch */
  navigateToPharmacyAdjustmentBillItemSearch(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPharmacyAdjustmentBillItemSearch', null);
  }

  /** POST /api/searchController/navigateToPharmacyBillSearch */
  navigateToPharmacyBillSearch(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPharmacyBillSearch', null);
  }

  /** POST /api/searchController/navigateToPharmacyBillSearchByItem */
  navigateToPharmacyBillSearchByItem(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPharmacyBillSearchByItem', null);
  }

  /** POST /api/searchController/navigateToPharmacyReturnWithoutReceipt */
  navigateToPharmacyReturnWithoutReceipt(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPharmacyReturnWithoutReceipt', null);
  }

  /** POST /api/searchController/navigateToProfessionalFeePayments */
  navigateToProfessionalFeePayments(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToProfessionalFeePayments', null);
  }

  /** POST /api/searchController/navigateToProfessionalFees */
  navigateToProfessionalFees(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToProfessionalFees', null);
  }

  /** POST /api/searchController/navigateToProfessionalPaymentBillList */
  navigateToProfessionalPaymentBillList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToProfessionalPaymentBillList', null);
  }

  /** POST /api/searchController/navigateToProfessionalPayments */
  navigateToProfessionalPayments(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToProfessionalPayments', null);
  }

  /** POST /api/searchController/navigateToPurchaseOrderFinalize */
  navigateToPurchaseOrderFinalize(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToPurchaseOrderFinalize', null);
  }

  /** POST /api/searchController/navigateToReceiveListToApprove */
  navigateToReceiveListToApprove(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToReceiveListToApprove', null);
  }

  /** POST /api/searchController/navigateToReceiveListToFinalize */
  navigateToReceiveListToFinalize(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToReceiveListToFinalize', null);
  }

  /** POST /api/searchController/navigateToRequestListAndRefresh */
  navigateToRequestListAndRefresh(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToRequestListAndRefresh', null);
  }

  /** POST /api/searchController/navigateToReturnBillList */
  navigateToReturnBillList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToReturnBillList', null);
  }

  /** POST /api/searchController/navigateToReturnReceivedGoods */
  navigateToReturnReceivedGoods(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToReturnReceivedGoods', null);
  }

  /** POST /api/searchController/navigateToSendSms */
  navigateToSendSms(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToSendSms', null);
  }

  /** POST /api/searchController/navigateToShiftEndCash */
  navigateToShiftEndCash(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToShiftEndCash', null);
  }

  /** POST /api/searchController/navigateToShiftStartAndEnd */
  navigateToShiftStartAndEnd(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToShiftStartAndEnd', null);
  }

  /** POST /api/searchController/navigateToStaffCreditBillList */
  navigateToStaffCreditBillList(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToStaffCreditBillList', null);
  }

  /** POST /api/searchController/navigateToTransferRequestApprove */
  navigateToTransferRequestApprove(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToTransferRequestApprove', null);
  }

  /** POST /api/searchController/navigateToTransferRequestFinalize */
  navigateToTransferRequestFinalize(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToTransferRequestFinalize', null);
  }

  /** POST /api/searchController/navigateToUserFinancialTransactionSummaryByBill */
  navigateToUserFinancialTransactionSummaryByBill(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToUserFinancialTransactionSummaryByBill', null);
  }

  /** POST /api/searchController/navigateToWhtReport */
  navigateToWhtReport(): Observable<void> {
    return this.http.post<void>('/api/searchController/navigateToWhtReport', null);
  }

  /** GET /api/searchController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/netTotal');
  }

  /** GET /api/searchController/netTotalValue */
  getNetTotalValue(): Observable<number> {
    return this.http.get<number>('/api/searchController/netTotalValue');
  }

  /** GET /api/searchController/opdPackageBillSelector */
  getOpdPackageBillSelector(): Observable<string[]> {
    return this.http.get<string[]>('/api/searchController/opdPackageBillSelector');
  }

  /** GET /api/searchController/opdSaleSummaryDtos */
  getOpdSaleSummaryDtos(): Observable<SearchControllerOpdSaleSummaryDtosView[]> {
    return this.http.get<SearchControllerOpdSaleSummaryDtosView[]>('/api/searchController/opdSaleSummaryDtos');
  }

  /** GET /api/searchController/patients */
  getPatients(): Observable<SearchControllerPatientsView[]> {
    return this.http.get<SearchControllerPatientsView[]>('/api/searchController/patients');
  }

  /** GET /api/searchController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/searchController/paymentMethod');
  }

  /** GET /api/searchController/paymentMethods */
  getPaymentMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/searchController/paymentMethods');
  }

  /** GET /api/searchController/pharmacyAdjustmentBillItemDtos */
  getPharmacyAdjustmentBillItemDtos(): Observable<SearchControllerPharmacyAdjustmentBillItemDtosView[]> {
    return this.http.get<SearchControllerPharmacyAdjustmentBillItemDtosView[]>('/api/searchController/pharmacyAdjustmentBillItemDtos');
  }

  /** GET /api/searchController/pharmacyAdjustmentTypeSelectItems */
  getPharmacyAdjustmentTypeSelectItems(): Observable<unknown[]> {
    return this.http.get<unknown[]>('/api/searchController/pharmacyAdjustmentTypeSelectItems');
  }

  /** GET /api/searchController/preBillSearchDtos */
  getPreBillSearchDtos(): Observable<SearchControllerPreBillSearchDtosView[]> {
    return this.http.get<SearchControllerPreBillSearchDtosView[]>('/api/searchController/preBillSearchDtos');
  }

  /** POST /api/searchController/processAllFinancialTransactionalBillListBySingleUserByIds */
  processAllFinancialTransactionalBillListBySingleUserByIds(body: SearchControllerProcessAllFinancialTransactionalBillListBySingleUserByIdsRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/processAllFinancialTransactionalBillListBySingleUserByIds', body);
  }

  /** POST /api/searchController/processAllFinancialTransactionalSummarybySingleUserByIds */
  processAllFinancialTransactionalSummarybySingleUserByIds(body: SearchControllerProcessAllFinancialTransactionalSummarybySingleUserByIdsRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/processAllFinancialTransactionalSummarybySingleUserByIds', body);
  }

  /** POST /api/searchController/reportSettledPharmacyBills */
  reportSettledPharmacyBills(body: SearchControllerReportSettledPharmacyBillsRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/reportSettledPharmacyBills', body);
  }

  /** GET /api/searchController/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/searchController/reportType');
  }

  /** POST /api/searchController/resetAllFiltersExceptDateRange */
  resetAllFiltersExceptDateRange(): Observable<void> {
    return this.http.post<void>('/api/searchController/resetAllFiltersExceptDateRange', null);
  }

  /** POST /api/searchController/searchApprovedReportsWithCancelledOrReturnedBills */
  searchApprovedReportsWithCancelledOrReturnedBills(body: SearchControllerSearchApprovedReportsWithCancelledOrReturnedBillsRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/searchApprovedReportsWithCancelledOrReturnedBills', body);
  }

  /** POST /api/searchController/searchOpdBatchBillsSettledAtCashier */
  searchOpdBatchBillsSettledAtCashier(): Observable<void> {
    return this.http.post<void>('/api/searchController/searchOpdBatchBillsSettledAtCashier', null);
  }

  /** POST /api/searchController/searchOpdBatchBillsSettledOrNotSettled */
  searchOpdBatchBillsSettledOrNotSettled(): Observable<void> {
    return this.http.post<void>('/api/searchController/searchOpdBatchBillsSettledOrNotSettled', null);
  }

  /** POST /api/searchController/searchOpdBatchBillsToSettleAtCashier */
  searchOpdBatchBillsToSettleAtCashier(): Observable<void> {
    return this.http.post<void>('/api/searchController/searchOpdBatchBillsToSettleAtCashier', null);
  }

  /** POST /api/searchController/searchPharmacyBillsByBillType */
  searchPharmacyBillsByBillType(body: SearchControllerSearchPharmacyBillsByBillTypeRequest): Observable<void> {
    return this.http.post<void>('/api/searchController/searchPharmacyBillsByBillType', body);
  }

  /** GET /api/searchController/searchType */
  getSearchType(): Observable<string> {
    return this.http.get<string>('/api/searchController/searchType');
  }

  /** POST /api/searchController/selectAllPharmacyAdjustmentTypes */
  selectAllPharmacyAdjustmentTypes(): Observable<void> {
    return this.http.post<void>('/api/searchController/selectAllPharmacyAdjustmentTypes', null);
  }

  /** GET /api/searchController/selectedOpdPackageBillSelector */
  getSelectedOpdPackageBillSelector(): Observable<string> {
    return this.http.get<string>('/api/searchController/selectedOpdPackageBillSelector');
  }

  /** GET /api/searchController/selectedPharmacyAdjustmentTypes */
  getSelectedPharmacyAdjustmentTypes(): Observable<BillTypeAtomic[]> {
    return this.http.get<BillTypeAtomic[]>('/api/searchController/selectedPharmacyAdjustmentTypes');
  }

  /** POST /api/searchController/settleBillByBarcode */
  settleBillByBarcode(body: number): Observable<void> {
    return this.http.post<void>('/api/searchController/settleBillByBarcode', body);
  }

  /** GET /api/searchController/settledBillType */
  getSettledBillType(): Observable<string> {
    return this.http.get<string>('/api/searchController/settledBillType');
  }

  /** GET /api/searchController/showLoggedDepartmentOnly */
  getShowLoggedDepartmentOnly(): Observable<boolean> {
    return this.http.get<boolean>('/api/searchController/showLoggedDepartmentOnly');
  }

  /** GET /api/searchController/slipTotal */
  getSlipTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/slipTotal');
  }

  /** GET /api/searchController/smsText */
  getSmsText(): Observable<string> {
    return this.http.get<string>('/api/searchController/smsText');
  }

  /** GET /api/searchController/staffTotal */
  getStaffTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/staffTotal');
  }

  /** GET /api/searchController/startBillId */
  getStartBillId(): Observable<number> {
    return this.http.get<number>('/api/searchController/startBillId');
  }

  /** GET /api/searchController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/searchController/toDate');
  }

  /** POST /api/searchController/toListAllBills */
  toListAllBills(): Observable<void> {
    return this.http.post<void>('/api/searchController/toListAllBills', null);
  }

  /** POST /api/searchController/toListAllPayments */
  toListAllPayments(): Observable<void> {
    return this.http.post<void>('/api/searchController/toListAllPayments', null);
  }

  /** POST /api/searchController/toSearchBills */
  toSearchBills(): Observable<void> {
    return this.http.post<void>('/api/searchController/toSearchBills', null);
  }

  /** GET /api/searchController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/searchController/total');
  }

  /** GET /api/searchController/totalBillCount */
  getTotalBillCount(): Observable<number> {
    return this.http.get<number>('/api/searchController/totalBillCount');
  }

  /** GET /api/searchController/totalOfOtherPayments */
  getTotalOfOtherPayments(): Observable<number> {
    return this.http.get<number>('/api/searchController/totalOfOtherPayments');
  }

  /** GET /api/searchController/totalPaying */
  getTotalPaying(): Observable<number> {
    return this.http.get<number>('/api/searchController/totalPaying');
  }

  /** GET /api/searchController/transferRequestDtos */
  getTransferRequestDtos(): Observable<SearchControllerTransferRequestDtosView[]> {
    return this.http.get<SearchControllerTransferRequestDtosView[]>('/api/searchController/transferRequestDtos');
  }

  /** GET /api/searchController/uniqueSmsText */
  getUniqueSmsText(): Observable<string> {
    return this.http.get<string>('/api/searchController/uniqueSmsText');
  }

  /** GET /api/searchController/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/searchController/visitType');
  }

  /** GET /api/searchController/withProfessionalFee */
  getWithProfessionalFee(): Observable<boolean> {
    return this.http.get<boolean>('/api/searchController/withProfessionalFee');
  }
}
