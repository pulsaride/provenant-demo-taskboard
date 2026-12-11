// Typed client of the REST endpoints that replace the JSF backing bean `commonReport`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillType, CommonReportBlankBillsView, CommonReportCashChequeCreditSummeryView, CommonReportCashChequeSumAfterView, CommonReportCashChequeSumView, CommonReportCreateCollectingCenterSummeryTableRequest, CommonReportCreateGRNBillItemForStoreRequest, CommonReportCreateTableByBillTypeRequest, CommonReportCreditSlipSumAfterView, CommonReportCreditSlipSumView, CommonReportDataTableDataByType2View, CommonReportDataTableDataView, CommonReportFillBillTypeBillsRequest, CommonReportFillChannellingReferralBillSummaryRequest, CommonReportFillDoctorReferralBillsRequest, CommonReportFillInpatientReferralBillSummaryRequest, CommonReportFillInstitutionReferralBillsRequest, CommonReportFillOpdReferralBillSummaryRequest, CommonReportGRNPaymentTotalView, CommonReportGrnTotalExpensesView, CommonReportGrnTotalView, CommonReportPharmacyCashBilledBillsView, CommonReportPharmacyCashCancelBillsView, CommonReportPharmacyCashReturnbillView, CommonReportPharmacyCreditBilledBillsView, CommonReportPharmacyCreditCancelBillsView, CommonReportPharmacyCreditReturnbillView, CommonReportPurchaseTotalView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CommonReportApi {
  private readonly http = inject(HttpClient);

  /** GET /api/commonReport/GRNPaymentTotal */
  getGRNPaymentTotal(): Observable<CommonReportGRNPaymentTotalView[]> {
    return this.http.get<CommonReportGRNPaymentTotalView[]>('/api/commonReport/GRNPaymentTotal');
  }

  /** GET /api/commonReport/billTotal */
  getBillTotal(): Observable<number> {
    return this.http.get<number>('/api/commonReport/billTotal');
  }

  /** GET /api/commonReport/billTotalCancel */
  getBillTotalCancel(): Observable<number> {
    return this.http.get<number>('/api/commonReport/billTotalCancel');
  }

  /** GET /api/commonReport/billTotalCancelHos */
  getBillTotalCancelHos(): Observable<number> {
    return this.http.get<number>('/api/commonReport/billTotalCancelHos');
  }

  /** GET /api/commonReport/billTotalCancelStaff */
  getBillTotalCancelStaff(): Observable<number> {
    return this.http.get<number>('/api/commonReport/billTotalCancelStaff');
  }

  /** GET /api/commonReport/billTotalHos */
  getBillTotalHos(): Observable<number> {
    return this.http.get<number>('/api/commonReport/billTotalHos');
  }

  /** GET /api/commonReport/billTotalRefund */
  getBillTotalRefund(): Observable<number> {
    return this.http.get<number>('/api/commonReport/billTotalRefund');
  }

  /** GET /api/commonReport/billTotalRefundHos */
  getBillTotalRefundHos(): Observable<number> {
    return this.http.get<number>('/api/commonReport/billTotalRefundHos');
  }

  /** GET /api/commonReport/billTotalRefundStaff */
  getBillTotalRefundStaff(): Observable<number> {
    return this.http.get<number>('/api/commonReport/billTotalRefundStaff');
  }

  /** GET /api/commonReport/billTotalStaff */
  getBillTotalStaff(): Observable<number> {
    return this.http.get<number>('/api/commonReport/billTotalStaff');
  }

  /** GET /api/commonReport/billType */
  getBillType(): Observable<BillType> {
    return this.http.get<BillType>('/api/commonReport/billType');
  }

  /** GET /api/commonReport/blankBills */
  getBlankBills(): Observable<CommonReportBlankBillsView[]> {
    return this.http.get<CommonReportBlankBillsView[]>('/api/commonReport/blankBills');
  }

  /** GET /api/commonReport/cashChequeCreditSummery */
  getCashChequeCreditSummery(): Observable<CommonReportCashChequeCreditSummeryView[]> {
    return this.http.get<CommonReportCashChequeCreditSummeryView[]>('/api/commonReport/cashChequeCreditSummery');
  }

  /** GET /api/commonReport/cashChequeSum */
  getCashChequeSum(): Observable<CommonReportCashChequeSumView[]> {
    return this.http.get<CommonReportCashChequeSumView[]>('/api/commonReport/cashChequeSum');
  }

  /** GET /api/commonReport/cashChequeSumAfter */
  getCashChequeSumAfter(): Observable<CommonReportCashChequeSumAfterView[]> {
    return this.http.get<CommonReportCashChequeSumAfterView[]>('/api/commonReport/cashChequeSumAfter');
  }

  /** POST /api/commonReport/createCollectingCenterSummeryTable */
  createCollectingCenterSummeryTable(body: CommonReportCreateCollectingCenterSummeryTableRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport/createCollectingCenterSummeryTable', body);
  }

  /** POST /api/commonReport/createGRNBillItemForStore */
  createGRNBillItemForStore(body: CommonReportCreateGRNBillItemForStoreRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport/createGRNBillItemForStore', body);
  }

  /** POST /api/commonReport/createTableByBillType */
  createTableByBillType(body: CommonReportCreateTableByBillTypeRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport/createTableByBillType', body);
  }

  /** GET /api/commonReport/creditSlipSum */
  getCreditSlipSum(): Observable<CommonReportCreditSlipSumView[]> {
    return this.http.get<CommonReportCreditSlipSumView[]>('/api/commonReport/creditSlipSum');
  }

  /** GET /api/commonReport/creditSlipSumAfter */
  getCreditSlipSumAfter(): Observable<CommonReportCreditSlipSumAfterView[]> {
    return this.http.get<CommonReportCreditSlipSumAfterView[]>('/api/commonReport/creditSlipSumAfter');
  }

  /** GET /api/commonReport/dataTableData */
  getDataTableData(): Observable<CommonReportDataTableDataView[]> {
    return this.http.get<CommonReportDataTableDataView[]>('/api/commonReport/dataTableData');
  }

  /** GET /api/commonReport/dataTableDataByType2 */
  getDataTableDataByType2(): Observable<CommonReportDataTableDataByType2View[]> {
    return this.http.get<CommonReportDataTableDataByType2View[]>('/api/commonReport/dataTableDataByType2');
  }

  /** GET /api/commonReport/departmentId */
  getDepartmentId(): Observable<string> {
    return this.http.get<string>('/api/commonReport/departmentId');
  }

  /** POST /api/commonReport/fillBillTypeBills */
  fillBillTypeBills(body: CommonReportFillBillTypeBillsRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport/fillBillTypeBills', body);
  }

  /** POST /api/commonReport/fillChannellingReferralBillSummary */
  fillChannellingReferralBillSummary(body: CommonReportFillChannellingReferralBillSummaryRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport/fillChannellingReferralBillSummary', body);
  }

  /** POST /api/commonReport/fillDoctorReferralBills */
  fillDoctorReferralBills(body: CommonReportFillDoctorReferralBillsRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport/fillDoctorReferralBills', body);
  }

  /** POST /api/commonReport/fillInpatientReferralBillSummary */
  fillInpatientReferralBillSummary(body: CommonReportFillInpatientReferralBillSummaryRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport/fillInpatientReferralBillSummary', body);
  }

  /** POST /api/commonReport/fillInstitutionReferralBills */
  fillInstitutionReferralBills(body: CommonReportFillInstitutionReferralBillsRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport/fillInstitutionReferralBills', body);
  }

  /** POST /api/commonReport/fillOpdReferralBillSummary */
  fillOpdReferralBillSummary(body: CommonReportFillOpdReferralBillSummaryRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport/fillOpdReferralBillSummary', body);
  }

  /** GET /api/commonReport/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/commonReport/fromDate');
  }

  /** GET /api/commonReport/fromReciptNo */
  getFromReciptNo(): Observable<string> {
    return this.http.get<string>('/api/commonReport/fromReciptNo');
  }

  /** GET /api/commonReport/grnTotal */
  getGrnTotal(): Observable<CommonReportGrnTotalView[]> {
    return this.http.get<CommonReportGrnTotalView[]>('/api/commonReport/grnTotal');
  }

  /** GET /api/commonReport/grnTotalExpenses */
  getGrnTotalExpenses(): Observable<CommonReportGrnTotalExpensesView[]> {
    return this.http.get<CommonReportGrnTotalExpensesView[]>('/api/commonReport/grnTotalExpenses');
  }

  /** GET /api/commonReport/invoceNo */
  getInvoceNo(): Observable<string> {
    return this.http.get<string>('/api/commonReport/invoceNo');
  }

  /** POST /api/commonReport/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/commonReport/makeNull', null);
  }

  /** POST /api/commonReport/navigateBackToGRNSummary */
  navigateBackToGRNSummary(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateBackToGRNSummary', null);
  }

  /** POST /api/commonReport/navigateToCashierDetailedReport */
  navigateToCashierDetailedReport(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToCashierDetailedReport', null);
  }

  /** POST /api/commonReport/navigateToPharmacyPurchaseOrderReportDetail */
  navigateToPharmacyPurchaseOrderReportDetail(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyPurchaseOrderReportDetail', null);
  }

  /** POST /api/commonReport/navigateToPharmacyReportSaleByBillItems */
  navigateToPharmacyReportSaleByBillItems(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyReportSaleByBillItems', null);
  }

  /** POST /api/commonReport/navigateToPharmacyReportSaleByDateDetail */
  navigateToPharmacyReportSaleByDateDetail(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyReportSaleByDateDetail', null);
  }

  /** POST /api/commonReport/navigateToPharmacyReportSaleByDateDetailByPaymentMethod */
  navigateToPharmacyReportSaleByDateDetailByPaymentMethod(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyReportSaleByDateDetailByPaymentMethod', null);
  }

  /** POST /api/commonReport/navigateToPharmacyReportSaleByDateDetailByPaymentScheme */
  navigateToPharmacyReportSaleByDateDetailByPaymentScheme(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyReportSaleByDateDetailByPaymentScheme', null);
  }

  /** POST /api/commonReport/navigateToPharmacyReportSaleByDateDetailByPaymentScheme1 */
  navigateToPharmacyReportSaleByDateDetailByPaymentScheme1(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyReportSaleByDateDetailByPaymentScheme1', null);
  }

  /** POST /api/commonReport/navigateToPharmacyReportSaleByDateSummary */
  navigateToPharmacyReportSaleByDateSummary(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyReportSaleByDateSummary', null);
  }

  /** POST /api/commonReport/navigateToPharmacyReportSaleByDateSummaryPaymentMethod */
  navigateToPharmacyReportSaleByDateSummaryPaymentMethod(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyReportSaleByDateSummaryPaymentMethod', null);
  }

  /** POST /api/commonReport/navigateToPharmacyReportSaleByDateSummaryPaymentMethodByBill */
  navigateToPharmacyReportSaleByDateSummaryPaymentMethodByBill(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyReportSaleByDateSummaryPaymentMethodByBill', null);
  }

  /** POST /api/commonReport/navigateToPharmacyReportSummary */
  navigateToPharmacyReportSummary(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyReportSummary', null);
  }

  /** POST /api/commonReport/navigateToPharmacySaleSummery */
  navigateToPharmacySaleSummery(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacySaleSummery', null);
  }

  /** POST /api/commonReport/navigateToPharmacySaleSummeryByDate */
  navigateToPharmacySaleSummeryByDate(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacySaleSummeryByDate', null);
  }

  /** POST /api/commonReport/navigateToPharmacyTransferReportSummary */
  navigateToPharmacyTransferReportSummary(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToPharmacyTransferReportSummary', null);
  }

  /** POST /api/commonReport/navigateToReportCashierDetailedByDepartment */
  navigateToReportCashierDetailedByDepartment(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToReportCashierDetailedByDepartment', null);
  }

  /** POST /api/commonReport/navigateToReportCashierDetailedByUser */
  navigateToReportCashierDetailedByUser(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToReportCashierDetailedByUser', null);
  }

  /** POST /api/commonReport/navigateToReportCashierDetailedByUser1 */
  navigateToReportCashierDetailedByUser1(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToReportCashierDetailedByUser1', null);
  }

  /** POST /api/commonReport/navigateToReportCashierSummaryAll */
  navigateToReportCashierSummaryAll(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToReportCashierSummaryAll', null);
  }

  /** POST /api/commonReport/navigateToReportCashierSummaryAllTotalOnly */
  navigateToReportCashierSummaryAllTotalOnly(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToReportCashierSummaryAllTotalOnly', null);
  }

  /** POST /api/commonReport/navigateToReportCashierSummaryByUser */
  navigateToReportCashierSummaryByUser(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToReportCashierSummaryByUser', null);
  }

  /** POST /api/commonReport/navigateToReportCashierSummeryByDepartmentwise */
  navigateToReportCashierSummeryByDepartmentwise(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToReportCashierSummeryByDepartmentwise', null);
  }

  /** POST /api/commonReport/navigateToReportCashierSummeryByUser */
  navigateToReportCashierSummeryByUser(): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToReportCashierSummeryByUser', null);
  }

  /** POST /api/commonReport/navigateToViewGrnBillFromGRNBillItemReport */
  navigateToViewGrnBillFromGRNBillItemReport(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToViewGrnBillFromGRNBillItemReport', null, { params: query(params) });
  }

  /** POST /api/commonReport/navigateToViewPOBillFromGRNBillItemReport */
  navigateToViewPOBillFromGRNBillItemReport(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/commonReport/navigateToViewPOBillFromGRNBillItemReport', null, { params: query(params) });
  }

  /** GET /api/commonReport/onlyHosFee */
  getOnlyHosFee(): Observable<boolean> {
    return this.http.get<boolean>('/api/commonReport/onlyHosFee');
  }

  /** GET /api/commonReport/onlyStaffFee */
  getOnlyStaffFee(): Observable<boolean> {
    return this.http.get<boolean>('/api/commonReport/onlyStaffFee');
  }

  /** GET /api/commonReport/pharmacyBhtIssueBilledBillTotals */
  getPharmacyBhtIssueBilledBillTotals(): Observable<number> {
    return this.http.get<number>('/api/commonReport/pharmacyBhtIssueBilledBillTotals');
  }

  /** GET /api/commonReport/pharmacyCashBilledBillTotals */
  getPharmacyCashBilledBillTotals(): Observable<number> {
    return this.http.get<number>('/api/commonReport/pharmacyCashBilledBillTotals');
  }

  /** GET /api/commonReport/pharmacyCashBilledBills */
  getPharmacyCashBilledBills(): Observable<CommonReportPharmacyCashBilledBillsView[]> {
    return this.http.get<CommonReportPharmacyCashBilledBillsView[]>('/api/commonReport/pharmacyCashBilledBills');
  }

  /** GET /api/commonReport/pharmacyCashCancelBillTotals */
  getPharmacyCashCancelBillTotals(): Observable<number> {
    return this.http.get<number>('/api/commonReport/pharmacyCashCancelBillTotals');
  }

  /** GET /api/commonReport/pharmacyCashCancelBills */
  getPharmacyCashCancelBills(): Observable<CommonReportPharmacyCashCancelBillsView[]> {
    return this.http.get<CommonReportPharmacyCashCancelBillsView[]>('/api/commonReport/pharmacyCashCancelBills');
  }

  /** GET /api/commonReport/pharmacyCashReturnbill */
  getPharmacyCashReturnbill(): Observable<CommonReportPharmacyCashReturnbillView[]> {
    return this.http.get<CommonReportPharmacyCashReturnbillView[]>('/api/commonReport/pharmacyCashReturnbill');
  }

  /** GET /api/commonReport/pharmacyCashReturnbillTotals */
  getPharmacyCashReturnbillTotals(): Observable<number> {
    return this.http.get<number>('/api/commonReport/pharmacyCashReturnbillTotals');
  }

  /** GET /api/commonReport/pharmacyCreditBilledBillTotals */
  getPharmacyCreditBilledBillTotals(): Observable<number> {
    return this.http.get<number>('/api/commonReport/pharmacyCreditBilledBillTotals');
  }

  /** GET /api/commonReport/pharmacyCreditBilledBills */
  getPharmacyCreditBilledBills(): Observable<CommonReportPharmacyCreditBilledBillsView[]> {
    return this.http.get<CommonReportPharmacyCreditBilledBillsView[]>('/api/commonReport/pharmacyCreditBilledBills');
  }

  /** GET /api/commonReport/pharmacyCreditCancelBillTotals */
  getPharmacyCreditCancelBillTotals(): Observable<number> {
    return this.http.get<number>('/api/commonReport/pharmacyCreditCancelBillTotals');
  }

  /** GET /api/commonReport/pharmacyCreditCancelBills */
  getPharmacyCreditCancelBills(): Observable<CommonReportPharmacyCreditCancelBillsView[]> {
    return this.http.get<CommonReportPharmacyCreditCancelBillsView[]>('/api/commonReport/pharmacyCreditCancelBills');
  }

  /** GET /api/commonReport/pharmacyCreditReturnbill */
  getPharmacyCreditReturnbill(): Observable<CommonReportPharmacyCreditReturnbillView[]> {
    return this.http.get<CommonReportPharmacyCreditReturnbillView[]>('/api/commonReport/pharmacyCreditReturnbill');
  }

  /** GET /api/commonReport/pharmacyCreditReturnbillTotals */
  getPharmacyCreditReturnbillTotals(): Observable<number> {
    return this.http.get<number>('/api/commonReport/pharmacyCreditReturnbillTotals');
  }

  /** GET /api/commonReport/pharmacyUnitIssueBilledBillTotals */
  getPharmacyUnitIssueBilledBillTotals(): Observable<number> {
    return this.http.get<number>('/api/commonReport/pharmacyUnitIssueBilledBillTotals');
  }

  /** GET /api/commonReport/purchaseTotal */
  getPurchaseTotal(): Observable<CommonReportPurchaseTotalView[]> {
    return this.http.get<CommonReportPurchaseTotalView[]>('/api/commonReport/purchaseTotal');
  }

  /** POST /api/commonReport/recreteModal */
  recreteModal(): Observable<void> {
    return this.http.post<void>('/api/commonReport/recreteModal', null);
  }

  /** POST /api/commonReport/recreteModal2 */
  recreteModal2(): Observable<void> {
    return this.http.post<void>('/api/commonReport/recreteModal2', null);
  }

  /** GET /api/commonReport/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/commonReport/toDate');
  }

  /** GET /api/commonReport/toReciptNo */
  getToReciptNo(): Observable<string> {
    return this.http.get<string>('/api/commonReport/toReciptNo');
  }

  /** GET /api/commonReport/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/commonReport/total');
  }

  /** GET /api/commonReport/totalCC */
  getTotalCC(): Observable<number> {
    return this.http.get<number>('/api/commonReport/totalCC');
  }

  /** GET /api/commonReport/totalFee */
  getTotalFee(): Observable<number> {
    return this.http.get<number>('/api/commonReport/totalFee');
  }

  /** GET /api/commonReport/totalHos */
  getTotalHos(): Observable<number> {
    return this.http.get<number>('/api/commonReport/totalHos');
  }

  /** GET /api/commonReport/totalVat */
  getTotalVat(): Observable<number> {
    return this.http.get<number>('/api/commonReport/totalVat');
  }
}
