// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyController/billTableCostTotal */
  getBillTableCostTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/billTableCostTotal');
  }

  /** GET /api/pharmacyController/billTablePurchaseTotal */
  getBillTablePurchaseTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/billTablePurchaseTotal');
  }

  /** GET /api/pharmacyController/billTableRetailTotal */
  getBillTableRetailTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/billTableRetailTotal');
  }

  /** POST /api/pharmacyController/bulkUpdateConsumptionAllowedDto */
  bulkUpdateConsumptionAllowedDto(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/bulkUpdateConsumptionAllowedDto', null);
  }

  /** POST /api/pharmacyController/bulkUpdateConsumptionNotAllowedDto */
  bulkUpdateConsumptionNotAllowedDto(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/bulkUpdateConsumptionNotAllowedDto', null);
  }

  /** POST /api/pharmacyController/bulkUpdateDiscountAllowedDto */
  bulkUpdateDiscountAllowedDto(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/bulkUpdateDiscountAllowedDto', null);
  }

  /** POST /api/pharmacyController/bulkUpdateDiscountNotAllowedDto */
  bulkUpdateDiscountNotAllowedDto(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/bulkUpdateDiscountNotAllowedDto', null);
  }

  /** POST /api/pharmacyController/bulkUpdateFractionsAllowedDto */
  bulkUpdateFractionsAllowedDto(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/bulkUpdateFractionsAllowedDto', null);
  }

  /** POST /api/pharmacyController/bulkUpdateFractionsNotAllowedDto */
  bulkUpdateFractionsNotAllowedDto(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/bulkUpdateFractionsNotAllowedDto', null);
  }

  /** POST /api/pharmacyController/bulkUpdateRefundsAllowedDto */
  bulkUpdateRefundsAllowedDto(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/bulkUpdateRefundsAllowedDto', null);
  }

  /** POST /api/pharmacyController/bulkUpdateRefundsNotAllowedDto */
  bulkUpdateRefundsNotAllowedDto(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/bulkUpdateRefundsNotAllowedDto', null);
  }

  /** GET /api/pharmacyController/completeAllStockItems */
  getCompleteAllStockItems(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/pharmacyController/completeAllStockItems', { params: query(params) });
  }

  /** POST /api/pharmacyController/deleteMultipleAmpps */
  deleteMultipleAmpps(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/deleteMultipleAmpps', null);
  }

  /** POST /api/pharmacyController/deleteMultipleAtms */
  deleteMultipleAtms(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/deleteMultipleAtms', null);
  }

  /** POST /api/pharmacyController/deleteMultipleVmpps */
  deleteMultipleVmpps(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/deleteMultipleVmpps', null);
  }

  /** POST /api/pharmacyController/deleteMultipleVtms */
  deleteMultipleVtms(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/deleteMultipleVtms', null);
  }

  /** POST /api/pharmacyController/deleteSelectedPharmaceuticalLight */
  deleteSelectedPharmaceuticalLight(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/deleteSelectedPharmaceuticalLight', null);
  }

  /** POST /api/pharmacyController/deleteSingleAmpp */
  deleteSingleAmpp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/deleteSingleAmpp', null);
  }

  /** POST /api/pharmacyController/deleteSingleAtm */
  deleteSingleAtm(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/deleteSingleAtm', null);
  }

  /** POST /api/pharmacyController/deleteSingleVmpp */
  deleteSingleVmpp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/deleteSingleVmpp', null);
  }

  /** POST /api/pharmacyController/deleteSingleVtm */
  deleteSingleVtm(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/deleteSingleVtm', null);
  }

  /** POST /api/pharmacyController/deselectAllAmpDtos */
  deselectAllAmpDtos(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/deselectAllAmpDtos', null);
  }

  /** POST /api/pharmacyController/fillPharmaceuticalLights */
  fillPharmaceuticalLights(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/fillPharmaceuticalLights', null);
  }

  /** GET /api/pharmacyController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyController/fromDate');
  }

  /** GET /api/pharmacyController/grantBhtIssueQty */
  getGrantBhtIssueQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/grantBhtIssueQty');
  }

  /** GET /api/pharmacyController/grantBhtValue */
  getGrantBhtValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/grantBhtValue');
  }

  /** GET /api/pharmacyController/grantDepartmentSaleIssueTotalQty */
  getGrantDepartmentSaleIssueTotalQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/grantDepartmentSaleIssueTotalQty');
  }

  /** GET /api/pharmacyController/grantSaleQty */
  getGrantSaleQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/grantSaleQty');
  }

  /** GET /api/pharmacyController/grantSaleValue */
  getGrantSaleValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/grantSaleValue');
  }

  /** GET /api/pharmacyController/grantStock */
  getGrantStock(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/grantStock');
  }

  /** POST /api/pharmacyController/navigateBackToGeneratedGrnDetailedRportTable */
  navigateBackToGeneratedGrnDetailedRportTable(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateBackToGeneratedGrnDetailedRportTable', null);
  }

  /** POST /api/pharmacyController/navigateToAllItemsTransactionSummary */
  navigateToAllItemsTransactionSummary(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToAllItemsTransactionSummary', null);
  }

  /** POST /api/pharmacyController/navigateToAmp */
  navigateToAmp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToAmp', null);
  }

  /** POST /api/pharmacyController/navigateToAmpMultiple */
  navigateToAmpMultiple(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToAmpMultiple', null);
  }

  /** POST /api/pharmacyController/navigateToAmpp */
  navigateToAmpp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToAmpp', null);
  }

  /** POST /api/pharmacyController/navigateToAmppMultiple */
  navigateToAmppMultiple(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToAmppMultiple', null);
  }

  /** POST /api/pharmacyController/navigateToAtc */
  navigateToAtc(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToAtc', null);
  }

  /** POST /api/pharmacyController/navigateToAtcMultiple */
  navigateToAtcMultiple(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToAtcMultiple', null);
  }

  /** POST /api/pharmacyController/navigateToAtm */
  navigateToAtm(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToAtm', null);
  }

  /** POST /api/pharmacyController/navigateToAtmMultiple */
  navigateToAtmMultiple(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToAtmMultiple', null);
  }

  /** POST /api/pharmacyController/navigateToBatchBinCard */
  navigateToBatchBinCard(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToBatchBinCard', null);
  }

  /** POST /api/pharmacyController/navigateToBinCard */
  navigateToBinCard(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToBinCard', null);
  }

  /** POST /api/pharmacyController/navigateToDepartmentErrorReport */
  navigateToDepartmentErrorReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToDepartmentErrorReport', null);
  }

  /** POST /api/pharmacyController/navigateToDepartmentStockByBatchMinus */
  navigateToDepartmentStockByBatchMinus(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToDepartmentStockByBatchMinus', null);
  }

  /** POST /api/pharmacyController/navigateToDiscardCategory */
  navigateToDiscardCategory(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToDiscardCategory', null);
  }

  /** POST /api/pharmacyController/navigateToDosageForms */
  navigateToDosageForms(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToDosageForms', null);
  }

  /** POST /api/pharmacyController/navigateToDosageFormsMultiple */
  navigateToDosageFormsMultiple(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToDosageFormsMultiple', null);
  }

  /** POST /api/pharmacyController/navigateToErrorChecking */
  navigateToErrorChecking(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToErrorChecking', null);
  }

  /** POST /api/pharmacyController/navigateToErrorCheckingByDate */
  navigateToErrorCheckingByDate(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToErrorCheckingByDate', null);
  }

  /** POST /api/pharmacyController/navigateToErrorCorrection */
  navigateToErrorCorrection(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToErrorCorrection', null);
  }

  /** POST /api/pharmacyController/navigateToImporterCategory */
  navigateToImporterCategory(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToImporterCategory', null);
  }

  /** POST /api/pharmacyController/navigateToImporters */
  navigateToImporters(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToImporters', null);
  }

  /** POST /api/pharmacyController/navigateToItemBinCard */
  navigateToItemBinCard(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemBinCard', null);
  }

  /** POST /api/pharmacyController/navigateToItemByDistributor */
  navigateToItemByDistributor(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemByDistributor', null);
  }

  /** POST /api/pharmacyController/navigateToItemDistributorImport */
  navigateToItemDistributorImport(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemDistributorImport', null);
  }

  /** POST /api/pharmacyController/navigateToItemImport */
  navigateToItemImport(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemImport', null);
  }

  /** POST /api/pharmacyController/navigateToItemImportBarcode */
  navigateToItemImportBarcode(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemImportBarcode', null);
  }

  /** POST /api/pharmacyController/navigateToItemImportByBarcode */
  navigateToItemImportByBarcode(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemImportByBarcode', null);
  }

  /** POST /api/pharmacyController/navigateToItemImportStocksByName */
  navigateToItemImportStocksByName(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemImportStocksByName', null);
  }

  /** POST /api/pharmacyController/navigateToItemImportWithStock */
  navigateToItemImportWithStock(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemImportWithStock', null);
  }

  /** POST /api/pharmacyController/navigateToItemImportWithoutStock */
  navigateToItemImportWithoutStock(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemImportWithoutStock', null);
  }

  /** POST /api/pharmacyController/navigateToItemMismatchReport */
  navigateToItemMismatchReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemMismatchReport', null);
  }

  /** POST /api/pharmacyController/navigateToItemNameFromBarcode */
  navigateToItemNameFromBarcode(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemNameFromBarcode', null);
  }

  /** POST /api/pharmacyController/navigateToItemNamesCorrectionBySnapshot */
  navigateToItemNamesCorrectionBySnapshot(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemNamesCorrectionBySnapshot', null);
  }

  /** POST /api/pharmacyController/navigateToItemNamesMissing */
  navigateToItemNamesMissing(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemNamesMissing', null);
  }

  /** POST /api/pharmacyController/navigateToItemSuppliers */
  navigateToItemSuppliers(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemSuppliers', null);
  }

  /** POST /api/pharmacyController/navigateToItemTransactionDetails */
  navigateToItemTransactionDetails(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemTransactionDetails', null);
  }

  /** POST /api/pharmacyController/navigateToItemsWithSuppliersAndPrices */
  navigateToItemsWithSuppliersAndPrices(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToItemsWithSuppliersAndPrices', null);
  }

  /** POST /api/pharmacyController/navigateToLabAmp */
  navigateToLabAmp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToLabAmp', null);
  }

  /** POST /api/pharmacyController/navigateToLabAmpp */
  navigateToLabAmpp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToLabAmpp', null);
  }

  /** POST /api/pharmacyController/navigateToLabAtm */
  navigateToLabAtm(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToLabAtm', null);
  }

  /** POST /api/pharmacyController/navigateToLabVmp */
  navigateToLabVmp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToLabVmp', null);
  }

  /** POST /api/pharmacyController/navigateToLabVmpp */
  navigateToLabVmpp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToLabVmpp', null);
  }

  /** POST /api/pharmacyController/navigateToLabVtm */
  navigateToLabVtm(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToLabVtm', null);
  }

  /** POST /api/pharmacyController/navigateToManagePharmaceuticals */
  navigateToManagePharmaceuticals(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToManagePharmaceuticals', null);
  }

  /** POST /api/pharmacyController/navigateToManufacturers */
  navigateToManufacturers(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToManufacturers', null);
  }

  /** POST /api/pharmacyController/navigateToPharmaceuticalItemCategories */
  navigateToPharmaceuticalItemCategories(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToPharmaceuticalItemCategories', null);
  }

  /** POST /api/pharmacyController/navigateToPharmacyAnalytics */
  navigateToPharmacyAnalytics(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToPharmacyAnalytics', null);
  }

  /** POST /api/pharmacyController/navigateToPurchaseOpeningStock */
  navigateToPurchaseOpeningStock(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToPurchaseOpeningStock', null);
  }

  /** POST /api/pharmacyController/navigateToReorderAnalysis */
  navigateToReorderAnalysis(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToReorderAnalysis', null);
  }

  /** POST /api/pharmacyController/navigateToReorderManagement */
  navigateToReorderManagement(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToReorderManagement', null);
  }

  /** POST /api/pharmacyController/navigateToStoreAmp */
  navigateToStoreAmp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToStoreAmp', null);
  }

  /** POST /api/pharmacyController/navigateToStoreAmpp */
  navigateToStoreAmpp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToStoreAmpp', null);
  }

  /** POST /api/pharmacyController/navigateToStoreAtm */
  navigateToStoreAtm(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToStoreAtm', null);
  }

  /** POST /api/pharmacyController/navigateToStoreVmp */
  navigateToStoreVmp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToStoreVmp', null);
  }

  /** POST /api/pharmacyController/navigateToStoreVmpp */
  navigateToStoreVmpp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToStoreVmpp', null);
  }

  /** POST /api/pharmacyController/navigateToStoreVtm */
  navigateToStoreVtm(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToStoreVtm', null);
  }

  /** POST /api/pharmacyController/navigateToSuppliers */
  navigateToSuppliers(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToSuppliers', null);
  }

  /** POST /api/pharmacyController/navigateToTransferRequestAll */
  navigateToTransferRequestAll(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToTransferRequestAll', null);
  }

  /** POST /api/pharmacyController/navigateToVmp */
  navigateToVmp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToVmp', null);
  }

  /** POST /api/pharmacyController/navigateToVmpMultiple */
  navigateToVmpMultiple(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToVmpMultiple', null);
  }

  /** POST /api/pharmacyController/navigateToVmpp */
  navigateToVmpp(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToVmpp', null);
  }

  /** POST /api/pharmacyController/navigateToVmppMultiple */
  navigateToVmppMultiple(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToVmppMultiple', null);
  }

  /** POST /api/pharmacyController/navigateToVtmDto */
  navigateToVtmDto(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToVtmDto', null);
  }

  /** POST /api/pharmacyController/navigateToVtmMultiple */
  navigateToVtmMultiple(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/navigateToVtmMultiple', null);
  }

  /** GET /api/pharmacyController/persentage */
  getPersentage(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/persentage');
  }

  /** GET /api/pharmacyController/purchaseType */
  getPurchaseType(): Observable<string> {
    return this.http.get<string>('/api/pharmacyController/purchaseType');
  }

  /** GET /api/pharmacyController/qty */
  getQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/qty');
  }

  /** GET /api/pharmacyController/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/pharmacyController/reportType');
  }

  /** POST /api/pharmacyController/selectAllAmpDtos */
  selectAllAmpDtos(): Observable<void> {
    return this.http.post<void>('/api/pharmacyController/selectAllAmpDtos', null);
  }

  /** GET /api/pharmacyController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyController/toDate');
  }

  /** GET /api/pharmacyController/totalActualNetValue */
  getTotalActualNetValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalActualNetValue');
  }

  /** GET /api/pharmacyController/totalCashCostValue */
  getTotalCashCostValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalCashCostValue');
  }

  /** GET /api/pharmacyController/totalCashPurchaseValue */
  getTotalCashPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalCashPurchaseValue');
  }

  /** GET /api/pharmacyController/totalCashSaleValue */
  getTotalCashSaleValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalCashSaleValue');
  }

  /** GET /api/pharmacyController/totalCostValue */
  getTotalCostValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalCostValue');
  }

  /** GET /api/pharmacyController/totalCreditCostValue */
  getTotalCreditCostValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalCreditCostValue');
  }

  /** GET /api/pharmacyController/totalCreditPurchaseValue */
  getTotalCreditPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalCreditPurchaseValue');
  }

  /** GET /api/pharmacyController/totalCreditSaleValue */
  getTotalCreditSaleValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalCreditSaleValue');
  }

  /** GET /api/pharmacyController/totalGrnNetTotalAbsolute */
  getTotalGrnNetTotalAbsolute(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalGrnNetTotalAbsolute');
  }

  /** GET /api/pharmacyController/totalNetTotal */
  getTotalNetTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalNetTotal');
  }

  /** GET /api/pharmacyController/totalNetValueAdjustment */
  getTotalNetValueAdjustment(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalNetValueAdjustment');
  }

  /** GET /api/pharmacyController/totalPurchase */
  getTotalPurchase(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalPurchase');
  }

  /** GET /api/pharmacyController/totalRetailValue */
  getTotalRetailValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalRetailValue');
  }

  /** GET /api/pharmacyController/totalReturnAmount */
  getTotalReturnAmount(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalReturnAmount');
  }

  /** GET /api/pharmacyController/totalSaleValue */
  getTotalSaleValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyController/totalSaleValue');
  }

  /** GET /api/pharmacyController/transferType */
  getTransferType(): Observable<string> {
    return this.http.get<string>('/api/pharmacyController/transferType');
  }
}
