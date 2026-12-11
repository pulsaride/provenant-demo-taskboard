// Typed client of the REST endpoints that replace the JSF backing bean `reportsStock`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillType, DepartmentType, ReportsStockFillAllDistributorStocksRequest, ReportsStockFillCategoryStocksByCatagoryRequest, ReportsStockFillDepartmentNonEmptyItemStocksRequest, ReportsStockFillDepartmentNonEmptyProductStocksRequest, ReportsStockFillDepartmentNonEmptyStocksByVmpRequest, ReportsStockFillDepartmentStockByItemOrderByVmpRequest, ReportsStockFillDepartmentStocksError2Request, ReportsStockFillDepartmentStocksForDownloadRequest, ReportsStockFillDepartmentStocksMinusRequest, ReportsStockFillDepartmentStocksRequest, ReportsStockFillDistributorStocksRequest, ReportsStockPrepareForPrintRequest, ReportsStockPrepareForViewRequest, ReportsStockReportKeyWordView, ReportsStockSiteView, ReportsStockStockDtosView, ReportsStockZeroStockReportDepartmentView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReportsStockApi {
  private readonly http = inject(HttpClient);

  /** GET /api/reportsStock/availableDepartmentTypes */
  getAvailableDepartmentTypes(): Observable<DepartmentType[]> {
    return this.http.get<DepartmentType[]>('/api/reportsStock/availableDepartmentTypes');
  }

  /** GET /api/reportsStock/billTypes */
  getBillTypes(): Observable<BillType[]> {
    return this.http.get<BillType[]>('/api/reportsStock/billTypes');
  }

  /** GET /api/reportsStock/date */
  getDate(): Observable<string> {
    return this.http.get<string>('/api/reportsStock/date');
  }

  /** POST /api/reportsStock/fillAllDistributorStocks */
  fillAllDistributorStocks(body: ReportsStockFillAllDistributorStocksRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillAllDistributorStocks', body);
  }

  /** POST /api/reportsStock/fillAllStaffStockItems */
  fillAllStaffStockItems(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillAllStaffStockItems', null);
  }

  /** POST /api/reportsStock/fillCategoryStocksByCatagory */
  fillCategoryStocksByCatagory(body: ReportsStockFillCategoryStocksByCatagoryRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillCategoryStocksByCatagory', body);
  }

  /** POST /api/reportsStock/fillDepartmentNonEmptyItemStocks */
  fillDepartmentNonEmptyItemStocks(body: ReportsStockFillDepartmentNonEmptyItemStocksRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDepartmentNonEmptyItemStocks', body);
  }

  /** POST /api/reportsStock/fillDepartmentNonEmptyProductStocks */
  fillDepartmentNonEmptyProductStocks(body: ReportsStockFillDepartmentNonEmptyProductStocksRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDepartmentNonEmptyProductStocks', body);
  }

  /** POST /api/reportsStock/fillDepartmentNonEmptyStocksByVmp */
  fillDepartmentNonEmptyStocksByVmp(body: ReportsStockFillDepartmentNonEmptyStocksByVmpRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDepartmentNonEmptyStocksByVmp', body);
  }

  /** POST /api/reportsStock/fillDepartmentStockByItemOrderByVmp */
  fillDepartmentStockByItemOrderByVmp(body: ReportsStockFillDepartmentStockByItemOrderByVmpRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDepartmentStockByItemOrderByVmp', body);
  }

  /** POST /api/reportsStock/fillDepartmentStocks */
  fillDepartmentStocks(body: ReportsStockFillDepartmentStocksRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDepartmentStocks', body);
  }

  /** POST /api/reportsStock/fillDepartmentStocksError2 */
  fillDepartmentStocksError2(body: ReportsStockFillDepartmentStocksError2Request): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDepartmentStocksError2', body);
  }

  /** POST /api/reportsStock/fillDepartmentStocksForDownload */
  fillDepartmentStocksForDownload(body: ReportsStockFillDepartmentStocksForDownloadRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDepartmentStocksForDownload', body);
  }

  /** POST /api/reportsStock/fillDepartmentStocksMinus */
  fillDepartmentStocksMinus(body: ReportsStockFillDepartmentStocksMinusRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDepartmentStocksMinus', body);
  }

  /** POST /api/reportsStock/fillDepartmentViceStockDtos */
  fillDepartmentViceStockDtos(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDepartmentViceStockDtos', null);
  }

  /** POST /api/reportsStock/fillDepartmentZeroItemStocks */
  fillDepartmentZeroItemStocks(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDepartmentZeroItemStocks', null);
  }

  /** POST /api/reportsStock/fillDistributorStocks */
  fillDistributorStocks(body: ReportsStockFillDistributorStocksRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/fillDistributorStocks', body);
  }

  /** GET /api/reportsStock/finalTotalPurchaseValue */
  getFinalTotalPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/finalTotalPurchaseValue');
  }

  /** GET /api/reportsStock/finalTotalSaleValue */
  getFinalTotalSaleValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/finalTotalSaleValue');
  }

  /** GET /api/reportsStock/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/reportsStock/fromDate');
  }

  /** GET /api/reportsStock/fromDateE */
  getFromDateE(): Observable<string> {
    return this.http.get<string>('/api/reportsStock/fromDateE');
  }

  /** GET /api/reportsStock/includeZeroStock */
  getIncludeZeroStock(): Observable<boolean> {
    return this.http.get<boolean>('/api/reportsStock/includeZeroStock');
  }

  /** POST /api/reportsStock/navigateToDepartmentViceStockReport */
  navigateToDepartmentViceStockReport(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToDepartmentViceStockReport', null);
  }

  /** POST /api/reportsStock/navigateToPharmacyReportDepartmentStockByItem */
  navigateToPharmacyReportDepartmentStockByItem(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToPharmacyReportDepartmentStockByItem', null);
  }

  /** POST /api/reportsStock/navigateToPharmacyReportDepartmentStockByItemDTO */
  navigateToPharmacyReportDepartmentStockByItemDTO(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToPharmacyReportDepartmentStockByItemDTO', null);
  }

  /** POST /api/reportsStock/navigateToPharmacyReportDepartmentStockByItemOrderByVmp */
  navigateToPharmacyReportDepartmentStockByItemOrderByVmp(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToPharmacyReportDepartmentStockByItemOrderByVmp', null);
  }

  /** POST /api/reportsStock/navigateToPharmacyReportDepartmentStockByZeroItem */
  navigateToPharmacyReportDepartmentStockByZeroItem(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToPharmacyReportDepartmentStockByZeroItem', null);
  }

  /** POST /api/reportsStock/navigateToPharmacyStockOverviewReport */
  navigateToPharmacyStockOverviewReport(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToPharmacyStockOverviewReport', null);
  }

  /** POST /api/reportsStock/navigateToShortExpiryByAmpPeriod */
  navigateToShortExpiryByAmpPeriod(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToShortExpiryByAmpPeriod', null);
  }

  /** POST /api/reportsStock/navigateToStockReportByBatch */
  navigateToStockReportByBatch(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToStockReportByBatch', null);
  }

  /** POST /api/reportsStock/navigateToStockReportByBatchDto */
  navigateToStockReportByBatchDto(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToStockReportByBatchDto', null);
  }

  /** POST /api/reportsStock/navigateToStockReportByBatchForExport */
  navigateToStockReportByBatchForExport(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToStockReportByBatchForExport', null);
  }

  /** POST /api/reportsStock/navigateToVmpStockReport */
  navigateToVmpStockReport(): Observable<void> {
    return this.http.post<void>('/api/reportsStock/navigateToVmpStockReport', null);
  }

  /** POST /api/reportsStock/prepareForPrint */
  prepareForPrint(body: ReportsStockPrepareForPrintRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/prepareForPrint', body);
  }

  /** POST /api/reportsStock/prepareForView */
  prepareForView(body: ReportsStockPrepareForViewRequest): Observable<void> {
    return this.http.post<void>('/api/reportsStock/prepareForView', body);
  }

  /** GET /api/reportsStock/purchaseValueAfterDisbursement */
  getPurchaseValueAfterDisbursement(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/purchaseValueAfterDisbursement');
  }

  /** GET /api/reportsStock/purchaseValueAfterGrn */
  getPurchaseValueAfterGrn(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/purchaseValueAfterGrn');
  }

  /** GET /api/reportsStock/purchaseValueAfterGrnReturnAndFreeQty */
  getPurchaseValueAfterGrnReturnAndFreeQty(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/purchaseValueAfterGrnReturnAndFreeQty');
  }

  /** GET /api/reportsStock/purchaseValueAfterSale */
  getPurchaseValueAfterSale(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/purchaseValueAfterSale');
  }

  /** GET /api/reportsStock/reportKeyWord */
  getReportKeyWord(): Observable<ReportsStockReportKeyWordView> {
    return this.http.get<ReportsStockReportKeyWordView>('/api/reportsStock/reportKeyWord');
  }

  /** GET /api/reportsStock/reportKeyWordFilterTypeLabel */
  getReportKeyWordFilterTypeLabel(): Observable<string> {
    return this.http.get<string>('/api/reportsStock/reportKeyWordFilterTypeLabel');
  }

  /** GET /api/reportsStock/saleValueAfterDisbursement */
  getSaleValueAfterDisbursement(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/saleValueAfterDisbursement');
  }

  /** GET /api/reportsStock/saleValueAfterGrn */
  getSaleValueAfterGrn(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/saleValueAfterGrn');
  }

  /** GET /api/reportsStock/saleValueAfterGrnReturnAndFreeQty */
  getSaleValueAfterGrnReturnAndFreeQty(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/saleValueAfterGrnReturnAndFreeQty');
  }

  /** GET /api/reportsStock/saleValueAfterSale */
  getSaleValueAfterSale(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/saleValueAfterSale');
  }

  /** GET /api/reportsStock/selectedDepartmentTypes */
  getSelectedDepartmentTypes(): Observable<DepartmentType[]> {
    return this.http.get<DepartmentType[]>('/api/reportsStock/selectedDepartmentTypes');
  }

  /** GET /api/reportsStock/selectedDepartmentTypesPrintDisplay */
  getSelectedDepartmentTypesPrintDisplay(): Observable<string> {
    return this.http.get<string>('/api/reportsStock/selectedDepartmentTypesPrintDisplay');
  }

  /** GET /api/reportsStock/site */
  getSite(): Observable<ReportsStockSiteView> {
    return this.http.get<ReportsStockSiteView>('/api/reportsStock/site');
  }

  /** GET /api/reportsStock/startingPurchaseValue */
  getStartingPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/startingPurchaseValue');
  }

  /** GET /api/reportsStock/startingSaleValue */
  getStartingSaleValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/startingSaleValue');
  }

  /** GET /api/reportsStock/stockCostValue */
  getStockCostValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/stockCostValue');
  }

  /** GET /api/reportsStock/stockDtos */
  getStockDtos(): Observable<ReportsStockStockDtosView[]> {
    return this.http.get<ReportsStockStockDtosView[]>('/api/reportsStock/stockDtos');
  }

  /** GET /api/reportsStock/stockPurchaseValue */
  getStockPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/stockPurchaseValue');
  }

  /** GET /api/reportsStock/stockSaleValue */
  getStockSaleValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/stockSaleValue');
  }

  /** GET /api/reportsStock/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/reportsStock/toDate');
  }

  /** GET /api/reportsStock/toDateE */
  getToDateE(): Observable<string> {
    return this.http.get<string>('/api/reportsStock/toDateE');
  }

  /** GET /api/reportsStock/totalDepartmentViceStockCostValue */
  getTotalDepartmentViceStockCostValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/totalDepartmentViceStockCostValue');
  }

  /** GET /api/reportsStock/totalDepartmentViceStockPurchaseValue */
  getTotalDepartmentViceStockPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/totalDepartmentViceStockPurchaseValue');
  }

  /** GET /api/reportsStock/totalDepartmentViceStockQuantity */
  getTotalDepartmentViceStockQuantity(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/totalDepartmentViceStockQuantity');
  }

  /** GET /api/reportsStock/totalDepartmentViceStockRetailValue */
  getTotalDepartmentViceStockRetailValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/totalDepartmentViceStockRetailValue');
  }

  /** GET /api/reportsStock/totalGrnFreeQtyPurchaseValue */
  getTotalGrnFreeQtyPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/totalGrnFreeQtyPurchaseValue');
  }

  /** GET /api/reportsStock/totalGrnFreeQtyRetailValue */
  getTotalGrnFreeQtyRetailValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/totalGrnFreeQtyRetailValue');
  }

  /** GET /api/reportsStock/totalPurchaseValue */
  getTotalPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/totalPurchaseValue');
  }

  /** GET /api/reportsStock/totalQty */
  getTotalQty(): Observable<number> {
    return this.http.get<number>('/api/reportsStock/totalQty');
  }

  /** GET /api/reportsStock/zeroStockReportDepartment */
  getZeroStockReportDepartment(): Observable<ReportsStockZeroStockReportDepartmentView> {
    return this.http.get<ReportsStockZeroStockReportDepartmentView>('/api/reportsStock/zeroStockReportDepartment');
  }
}
