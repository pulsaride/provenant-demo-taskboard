// Typed client of the REST endpoints that replace the JSF backing bean `dataAdministrationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DataAdministrationControllerAddBillFeesToProfessionalCancelBillsRequest, DataAdministrationControllerAddCompletedStateToBillsRequest, DataAdministrationControllerAddInstitutionToInvestigationsWithoutInstitutionRequest, DataAdministrationControllerAddWholesalePricesRequest, DataAdministrationControllerAssignPharmacyDepartmentTypeToPharmaceuticalItemsRequest, DataAdministrationControllerBackfillBfdForPreToSettleAtCashierBillsRequest, DataAdministrationControllerBackfillBfdForRetailRateAdjustmentBillsRequest, DataAdministrationControllerBackfillBfdForStockAdjustmentBillsRequest, DataAdministrationControllerClearAllJpaCachesRequest, DataAdministrationControllerConvertNameToCodeRequest, DataAdministrationControllerCorrectBillFinanceDetailsSignsRequest, DataAdministrationControllerCorrectCancellationAndRefundPaymentValuesRequest, DataAdministrationControllerCorrectCustomDateRangeBillingFeesRequest, DataAdministrationControllerCorrectDirectIssueInwardMedicineCancellationStockValuesRequest, DataAdministrationControllerCorrectHistoricalOpdBillingFeesRequest, DataAdministrationControllerCorrectInpatientDirectIssueBillFinanceDetailsRequest, DataAdministrationControllerCorrectOpdAndPharmacyRetailSaleBillFinanceDetailsRequest, DataAdministrationControllerCorrectPharmacyDisbursementSignsNativeRequest, DataAdministrationControllerCorrectPharmacyDisbursementSignsRequest, DataAdministrationControllerCorrectReturnWithoutTracingBillFinanceDetailsRequest, DataAdministrationControllerDetectWholeSaleBillsRequest, DataAdministrationControllerDischargeOldDuplicateEncountersRequest, DataAdministrationControllerDischargeStaleEncountersRequest, DataAdministrationControllerExecuteCustomDateRangeBillingFeesCorrectionRequest, DataAdministrationControllerExecuteHistoricalOpdBillingFeesCorrectionRequest, DataAdministrationControllerMakeRateFromPurchaseRateToSaleInTransferBillsRequest, DataAdministrationControllerMarkStaleHandoverCreateBillsAsCompletedRequest, DataAdministrationControllerMigrateInwardCreditCompanyBillsRequest, DataAdministrationControllerMigrateTransferBillItemFinanceDetailsRequest, DataAdministrationControllerNavigateToListMissingBillDeptNumberRequest, DataAdministrationControllerNavigateToListOpdBillsAndBillItemsFieldsRequest, DataAdministrationControllerPreviewBackfillBfdForRetailRateAdjustmentBillsRequest, DataAdministrationControllerPreviewBackfillBfdForStockAdjustmentBillsRequest, DataAdministrationControllerPreviewPharmacyDisbursementSignsCorrectionRequest, DataAdministrationControllerRefreshRequest, DataAdministrationControllerRemoveAllBillsAndBillItemsRequest, DataAdministrationControllerRemoveUnsedPharmaceuticalCategoriesRequest, DataAdministrationControllerRestBillNumberRequest, DataAdministrationControllerRetireAllBillRelatedDataRequest, DataAdministrationControllerRetireAllMembershipDataRequest, DataAdministrationControllerRetireAllPharmacyRelatedDataRequest, DataAdministrationControllerRunSqlToCreateFieldsRequest, DataAdministrationControllerSearchKeywordView, DataAdministrationControllerUpdateHistoricalStockDataRequest, DepartmentType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DataAdministrationControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/dataAdministrationController/addBillFeesToProfessionalCancelBills */
  addBillFeesToProfessionalCancelBills(body: DataAdministrationControllerAddBillFeesToProfessionalCancelBillsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/addBillFeesToProfessionalCancelBills', body);
  }

  /** POST /api/dataAdministrationController/addCompletedStateToBills */
  addCompletedStateToBills(body: DataAdministrationControllerAddCompletedStateToBillsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/addCompletedStateToBills', body);
  }

  /** POST /api/dataAdministrationController/addInstitutionToInvestigationsWithoutInstitution */
  addInstitutionToInvestigationsWithoutInstitution(body: DataAdministrationControllerAddInstitutionToInvestigationsWithoutInstitutionRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/addInstitutionToInvestigationsWithoutInstitution', body);
  }

  /** POST /api/dataAdministrationController/addWholesalePrices */
  addWholesalePrices(body: DataAdministrationControllerAddWholesalePricesRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/addWholesalePrices', body);
  }

  /** GET /api/dataAdministrationController/allCreateStetements */
  getAllCreateStetements(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/allCreateStetements');
  }

  /** POST /api/dataAdministrationController/assignPharmacyDepartmentTypeToPharmaceuticalItems */
  assignPharmacyDepartmentTypeToPharmaceuticalItems(body: DataAdministrationControllerAssignPharmacyDepartmentTypeToPharmaceuticalItemsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/assignPharmacyDepartmentTypeToPharmaceuticalItems', body);
  }

  /** GET /api/dataAdministrationController/auditDatabaseErrors */
  getAuditDatabaseErrors(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/auditDatabaseErrors');
  }

  /** GET /api/dataAdministrationController/auditDatabaseExecutionFeedback */
  getAuditDatabaseExecutionFeedback(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/auditDatabaseExecutionFeedback');
  }

  /** POST /api/dataAdministrationController/backfillBfdForPreToSettleAtCashierBills */
  backfillBfdForPreToSettleAtCashierBills(body: DataAdministrationControllerBackfillBfdForPreToSettleAtCashierBillsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/backfillBfdForPreToSettleAtCashierBills', body);
  }

  /** POST /api/dataAdministrationController/backfillBfdForRetailRateAdjustmentBills */
  backfillBfdForRetailRateAdjustmentBills(body: DataAdministrationControllerBackfillBfdForRetailRateAdjustmentBillsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/backfillBfdForRetailRateAdjustmentBills', body);
  }

  /** POST /api/dataAdministrationController/backfillBfdForStockAdjustmentBills */
  backfillBfdForStockAdjustmentBills(body: DataAdministrationControllerBackfillBfdForStockAdjustmentBillsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/backfillBfdForStockAdjustmentBills', body);
  }

  /** GET /api/dataAdministrationController/bool1 */
  getBool1(): Observable<boolean> {
    return this.http.get<boolean>('/api/dataAdministrationController/bool1');
  }

  /** GET /api/dataAdministrationController/bool2 */
  getBool2(): Observable<boolean> {
    return this.http.get<boolean>('/api/dataAdministrationController/bool2');
  }

  /** GET /api/dataAdministrationController/bool3 */
  getBool3(): Observable<boolean> {
    return this.http.get<boolean>('/api/dataAdministrationController/bool3');
  }

  /** GET /api/dataAdministrationController/bool4 */
  getBool4(): Observable<boolean> {
    return this.http.get<boolean>('/api/dataAdministrationController/bool4');
  }

  /** POST /api/dataAdministrationController/causeError */
  causeError(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/causeError', null);
  }

  /** POST /api/dataAdministrationController/clearAllJpaCaches */
  clearAllJpaCaches(body: DataAdministrationControllerClearAllJpaCachesRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/clearAllJpaCaches', body);
  }

  /** GET /api/dataAdministrationController/code */
  getCode(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/code');
  }

  /** POST /api/dataAdministrationController/convertNameToCode */
  convertNameToCode(body: DataAdministrationControllerConvertNameToCodeRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/convertNameToCode', body);
  }

  /** POST /api/dataAdministrationController/correctBillFinanceDetailsSigns */
  correctBillFinanceDetailsSigns(body: DataAdministrationControllerCorrectBillFinanceDetailsSignsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/correctBillFinanceDetailsSigns', body);
  }

  /** POST /api/dataAdministrationController/correctCancellationAndRefundPaymentValues */
  correctCancellationAndRefundPaymentValues(body: DataAdministrationControllerCorrectCancellationAndRefundPaymentValuesRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/correctCancellationAndRefundPaymentValues', body);
  }

  /** POST /api/dataAdministrationController/correctCustomDateRangeBillingFees */
  correctCustomDateRangeBillingFees(body: DataAdministrationControllerCorrectCustomDateRangeBillingFeesRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/correctCustomDateRangeBillingFees', body);
  }

  /** POST /api/dataAdministrationController/correctDirectIssueInwardMedicineCancellationStockValues */
  correctDirectIssueInwardMedicineCancellationStockValues(body: DataAdministrationControllerCorrectDirectIssueInwardMedicineCancellationStockValuesRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/correctDirectIssueInwardMedicineCancellationStockValues', body);
  }

  /** POST /api/dataAdministrationController/correctHistoricalOpdBillingFees */
  correctHistoricalOpdBillingFees(body: DataAdministrationControllerCorrectHistoricalOpdBillingFeesRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/correctHistoricalOpdBillingFees', body);
  }

  /** POST /api/dataAdministrationController/correctInpatientDirectIssueBillFinanceDetails */
  correctInpatientDirectIssueBillFinanceDetails(body: DataAdministrationControllerCorrectInpatientDirectIssueBillFinanceDetailsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/correctInpatientDirectIssueBillFinanceDetails', body);
  }

  /** POST /api/dataAdministrationController/correctOpdAndPharmacyRetailSaleBillFinanceDetails */
  correctOpdAndPharmacyRetailSaleBillFinanceDetails(body: DataAdministrationControllerCorrectOpdAndPharmacyRetailSaleBillFinanceDetailsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/correctOpdAndPharmacyRetailSaleBillFinanceDetails', body);
  }

  /** POST /api/dataAdministrationController/correctPharmacyDisbursementSigns */
  correctPharmacyDisbursementSigns(body: DataAdministrationControllerCorrectPharmacyDisbursementSignsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/correctPharmacyDisbursementSigns', body);
  }

  /** POST /api/dataAdministrationController/correctPharmacyDisbursementSignsNative */
  correctPharmacyDisbursementSignsNative(body: DataAdministrationControllerCorrectPharmacyDisbursementSignsNativeRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/correctPharmacyDisbursementSignsNative', body);
  }

  /** POST /api/dataAdministrationController/correctReturnWithoutTracingBillFinanceDetails */
  correctReturnWithoutTracingBillFinanceDetails(body: DataAdministrationControllerCorrectReturnWithoutTracingBillFinanceDetailsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/correctReturnWithoutTracingBillFinanceDetails', body);
  }

  /** POST /api/dataAdministrationController/createAllBillTypesFirstAndLastBill */
  createAllBillTypesFirstAndLastBill(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/createAllBillTypesFirstAndLastBill', null);
  }

  /** POST /api/dataAdministrationController/createAllSessionAsChannel */
  createAllSessionAsChannel(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/createAllSessionAsChannel', null);
  }

  /** POST /api/dataAdministrationController/createAllSessionAsVatable */
  createAllSessionAsVatable(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/createAllSessionAsVatable', null);
  }

  /** POST /api/dataAdministrationController/createInwardServiceBillWithPaymentmethord */
  createInwardServiceBillWithPaymentmethord(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/createInwardServiceBillWithPaymentmethord', null);
  }

  /** GET /api/dataAdministrationController/createdSql */
  getCreatedSql(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/createdSql');
  }

  /** GET /api/dataAdministrationController/departmentType */
  getDepartmentType(): Observable<DepartmentType> {
    return this.http.get<DepartmentType>('/api/dataAdministrationController/departmentType');
  }

  /** GET /api/dataAdministrationController/departmentTypeList */
  getDepartmentTypeList(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/dataAdministrationController/departmentTypeList');
  }

  /** POST /api/dataAdministrationController/detectWholeSaleBills */
  detectWholeSaleBills(body: DataAdministrationControllerDetectWholeSaleBillsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/detectWholeSaleBills', body);
  }

  /** POST /api/dataAdministrationController/dischargeOldDuplicateEncounters */
  dischargeOldDuplicateEncounters(body: DataAdministrationControllerDischargeOldDuplicateEncountersRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/dischargeOldDuplicateEncounters', body);
  }

  /** POST /api/dataAdministrationController/dischargeStaleEncounters */
  dischargeStaleEncounters(body: DataAdministrationControllerDischargeStaleEncountersRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/dischargeStaleEncounters', body);
  }

  /** GET /api/dataAdministrationController/editableVatableItem */
  getEditableVatableItem(): Observable<boolean> {
    return this.http.get<boolean>('/api/dataAdministrationController/editableVatableItem');
  }

  /** GET /api/dataAdministrationController/errors */
  getErrors(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/errors');
  }

  /** POST /api/dataAdministrationController/executeCustomDateRangeBillingFeesCorrection */
  executeCustomDateRangeBillingFeesCorrection(body: DataAdministrationControllerExecuteCustomDateRangeBillingFeesCorrectionRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/executeCustomDateRangeBillingFeesCorrection', body);
  }

  /** POST /api/dataAdministrationController/executeHistoricalOpdBillingFeesCorrection */
  executeHistoricalOpdBillingFeesCorrection(body: DataAdministrationControllerExecuteHistoricalOpdBillingFeesCorrectionRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/executeHistoricalOpdBillingFeesCorrection', body);
  }

  /** GET /api/dataAdministrationController/executionFeedback */
  getExecutionFeedback(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/executionFeedback');
  }

  /** POST /api/dataAdministrationController/fillDepartmentss */
  fillDepartmentss(body: DepartmentType): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/fillDepartmentss', body);
  }

  /** GET /api/dataAdministrationController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/fromDate');
  }

  /** GET /api/dataAdministrationController/item */
  getItem(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/item');
  }

  /** POST /api/dataAdministrationController/itemChangeListener */
  itemChangeListener(body: string): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/itemChangeListener', body);
  }

  /** GET /api/dataAdministrationController/mainDatabaseErrors */
  getMainDatabaseErrors(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/mainDatabaseErrors');
  }

  /** GET /api/dataAdministrationController/mainDatabaseExecutionFeedback */
  getMainDatabaseExecutionFeedback(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/mainDatabaseExecutionFeedback');
  }

  /** POST /api/dataAdministrationController/makeRateFromPurchaseRateToSaleInTransferBills */
  makeRateFromPurchaseRateToSaleInTransferBills(body: DataAdministrationControllerMakeRateFromPurchaseRateToSaleInTransferBillsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/makeRateFromPurchaseRateToSaleInTransferBills', body);
  }

  /** POST /api/dataAdministrationController/markStaleHandoverCreateBillsAsCompleted */
  markStaleHandoverCreateBillsAsCompleted(body: DataAdministrationControllerMarkStaleHandoverCreateBillsAsCompletedRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/markStaleHandoverCreateBillsAsCompleted', body);
  }

  /** POST /api/dataAdministrationController/migrateInwardCreditCompanyBills */
  migrateInwardCreditCompanyBills(body: DataAdministrationControllerMigrateInwardCreditCompanyBillsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/migrateInwardCreditCompanyBills', body);
  }

  /** POST /api/dataAdministrationController/migrateTransferBillItemFinanceDetails */
  migrateTransferBillItemFinanceDetails(body: DataAdministrationControllerMigrateTransferBillItemFinanceDetailsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/migrateTransferBillItemFinanceDetails', body);
  }

  /** GET /api/dataAdministrationController/name */
  getName(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/name');
  }

  /** POST /api/dataAdministrationController/navigateToAdminDataAdministration */
  navigateToAdminDataAdministration(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/navigateToAdminDataAdministration', null);
  }

  /** POST /api/dataAdministrationController/navigateToCheckMissingFields */
  navigateToCheckMissingFields(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/navigateToCheckMissingFields', null);
  }

  /** POST /api/dataAdministrationController/navigateToDownloadLogFiles */
  navigateToDownloadLogFiles(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/navigateToDownloadLogFiles', null);
  }

  /** POST /api/dataAdministrationController/navigateToListMissingBillDeptNumber */
  navigateToListMissingBillDeptNumber(body: DataAdministrationControllerNavigateToListMissingBillDeptNumberRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/navigateToListMissingBillDeptNumber', body);
  }

  /** POST /api/dataAdministrationController/navigateToListOpdBillsAndBillItemsFields */
  navigateToListOpdBillsAndBillItemsFields(body: DataAdministrationControllerNavigateToListOpdBillsAndBillItemsFieldsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/navigateToListOpdBillsAndBillItemsFields', body);
  }

  /** POST /api/dataAdministrationController/navigateToNameToCode */
  navigateToNameToCode(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/navigateToNameToCode', null);
  }

  /** POST /api/dataAdministrationController/navigateToReportExecutionLogs */
  navigateToReportExecutionLogs(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/navigateToReportExecutionLogs', null);
  }

  /** POST /api/dataAdministrationController/previewBackfillBfdForRetailRateAdjustmentBills */
  previewBackfillBfdForRetailRateAdjustmentBills(body: DataAdministrationControllerPreviewBackfillBfdForRetailRateAdjustmentBillsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/previewBackfillBfdForRetailRateAdjustmentBills', body);
  }

  /** POST /api/dataAdministrationController/previewBackfillBfdForStockAdjustmentBills */
  previewBackfillBfdForStockAdjustmentBills(body: DataAdministrationControllerPreviewBackfillBfdForStockAdjustmentBillsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/previewBackfillBfdForStockAdjustmentBills', body);
  }

  /** POST /api/dataAdministrationController/previewPharmacyDisbursementSignsCorrection */
  previewPharmacyDisbursementSignsCorrection(body: DataAdministrationControllerPreviewPharmacyDisbursementSignsCorrectionRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/previewPharmacyDisbursementSignsCorrection', body);
  }

  /** POST /api/dataAdministrationController/refresh */
  refresh(body: DataAdministrationControllerRefreshRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/refresh', body);
  }

  /** POST /api/dataAdministrationController/removeAllBillsAndBillItems */
  removeAllBillsAndBillItems(body: DataAdministrationControllerRemoveAllBillsAndBillItemsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/removeAllBillsAndBillItems', body);
  }

  /** POST /api/dataAdministrationController/removeUnsedPharmaceuticalCategories */
  removeUnsedPharmaceuticalCategories(body: DataAdministrationControllerRemoveUnsedPharmaceuticalCategoriesRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/removeUnsedPharmaceuticalCategories', body);
  }

  /** POST /api/dataAdministrationController/restBillNumber */
  restBillNumber(body: DataAdministrationControllerRestBillNumberRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/restBillNumber', body);
  }

  /** POST /api/dataAdministrationController/retireAllBillRelatedData */
  retireAllBillRelatedData(body: DataAdministrationControllerRetireAllBillRelatedDataRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/retireAllBillRelatedData', body);
  }

  /** POST /api/dataAdministrationController/retireAllMembershipData */
  retireAllMembershipData(body: DataAdministrationControllerRetireAllMembershipDataRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/retireAllMembershipData', body);
  }

  /** POST /api/dataAdministrationController/retireAllPharmacyRelatedData */
  retireAllPharmacyRelatedData(body: DataAdministrationControllerRetireAllPharmacyRelatedDataRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/retireAllPharmacyRelatedData', body);
  }

  /** GET /api/dataAdministrationController/runOnAuditDatabase */
  getRunOnAuditDatabase(): Observable<boolean> {
    return this.http.get<boolean>('/api/dataAdministrationController/runOnAuditDatabase');
  }

  /** GET /api/dataAdministrationController/runOnMainDatabase */
  getRunOnMainDatabase(): Observable<boolean> {
    return this.http.get<boolean>('/api/dataAdministrationController/runOnMainDatabase');
  }

  /** POST /api/dataAdministrationController/runSqlToCreateFields */
  runSqlToCreateFields(body: DataAdministrationControllerRunSqlToCreateFieldsRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/runSqlToCreateFields', body);
  }

  /** GET /api/dataAdministrationController/searchKeyword */
  getSearchKeyword(): Observable<DataAdministrationControllerSearchKeywordView> {
    return this.http.get<DataAdministrationControllerSearchKeywordView>('/api/dataAdministrationController/searchKeyword');
  }

  /** GET /api/dataAdministrationController/selectedWikiTableName */
  getSelectedWikiTableName(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/selectedWikiTableName');
  }

  /** GET /api/dataAdministrationController/staleEncounterDays */
  getStaleEncounterDays(): Observable<number> {
    return this.http.get<number>('/api/dataAdministrationController/staleEncounterDays');
  }

  /** GET /api/dataAdministrationController/suggestedSql */
  getSuggestedSql(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/suggestedSql');
  }

  /** GET /api/dataAdministrationController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/toDate');
  }

  /** POST /api/dataAdministrationController/updateHistoricalStockData */
  updateHistoricalStockData(body: DataAdministrationControllerUpdateHistoricalStockDataRequest): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/updateHistoricalStockData', body);
  }

  /** POST /api/dataAdministrationController/updateInwardServiceBillWithPaymentmethord */
  updateInwardServiceBillWithPaymentmethord(): Observable<void> {
    return this.http.post<void>('/api/dataAdministrationController/updateInwardServiceBillWithPaymentmethord', null);
  }

  /** GET /api/dataAdministrationController/val1 */
  getVal1(): Observable<number> {
    return this.http.get<number>('/api/dataAdministrationController/val1');
  }

  /** GET /api/dataAdministrationController/val2 */
  getVal2(): Observable<number> {
    return this.http.get<number>('/api/dataAdministrationController/val2');
  }

  /** GET /api/dataAdministrationController/val3 */
  getVal3(): Observable<number> {
    return this.http.get<number>('/api/dataAdministrationController/val3');
  }

  /** GET /api/dataAdministrationController/val4 */
  getVal4(): Observable<number> {
    return this.http.get<number>('/api/dataAdministrationController/val4');
  }

  /** GET /api/dataAdministrationController/vatPrecentage */
  getVatPrecentage(): Observable<number> {
    return this.http.get<number>('/api/dataAdministrationController/vatPrecentage');
  }

  /** GET /api/dataAdministrationController/vatableItem */
  getVatableItem(): Observable<boolean> {
    return this.http.get<boolean>('/api/dataAdministrationController/vatableItem');
  }

  /** GET /api/dataAdministrationController/vatableStatus */
  getVatableStatus(): Observable<boolean> {
    return this.http.get<boolean>('/api/dataAdministrationController/vatableStatus');
  }

  /** GET /api/dataAdministrationController/wikiFetchedDdlInfo */
  getWikiFetchedDdlInfo(): Observable<string> {
    return this.http.get<string>('/api/dataAdministrationController/wikiFetchedDdlInfo');
  }
}
