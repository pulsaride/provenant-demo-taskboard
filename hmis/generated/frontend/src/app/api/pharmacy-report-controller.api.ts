// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillType, DepartmentType, PaymentMethod, PharmacyReportControllerBillItemsDtosView, PharmacyReportControllerDtoListView, PharmacyReportControllerOpDrugReturnRowDtosView, PharmacyReportControllerStockConsumptionItemDtosView, PharmacyReportControllerStockCorrectionRowsView, PharmacyReportControllerStockLedgerDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyReportController/availableDepartmentTypes */
  getAvailableDepartmentTypes(): Observable<DepartmentType[]> {
    return this.http.get<DepartmentType[]>('/api/pharmacyReportController/availableDepartmentTypes');
  }

  /** GET /api/pharmacyReportController/billItemsDtos */
  getBillItemsDtos(): Observable<PharmacyReportControllerBillItemsDtosView[]> {
    return this.http.get<PharmacyReportControllerBillItemsDtosView[]>('/api/pharmacyReportController/billItemsDtos');
  }

  /** GET /api/pharmacyReportController/billTypes */
  getBillTypes(): Observable<BillType[]> {
    return this.http.get<BillType[]>('/api/pharmacyReportController/billTypes');
  }

  /** GET /api/pharmacyReportController/calAllInTotal */
  getCalAllInTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/calAllInTotal');
  }

  /** GET /api/pharmacyReportController/calAllOutTotal */
  getCalAllOutTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/calAllOutTotal');
  }

  /** GET /api/pharmacyReportController/consignmentItem */
  getConsignmentItem(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyReportController/consignmentItem');
  }

  /** GET /api/pharmacyReportController/costValueTotal */
  getCostValueTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/costValueTotal');
  }

  /** GET /api/pharmacyReportController/currentDateTime */
  getCurrentDateTime(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReportController/currentDateTime');
  }

  /** GET /api/pharmacyReportController/dateRange */
  getDateRange(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReportController/dateRange');
  }

  /** GET /api/pharmacyReportController/documentType */
  getDocumentType(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReportController/documentType');
  }

  /** GET /api/pharmacyReportController/dtoList */
  getDtoList(): Observable<PharmacyReportControllerDtoListView[]> {
    return this.http.get<PharmacyReportControllerDtoListView[]>('/api/pharmacyReportController/dtoList');
  }

  /** GET /api/pharmacyReportController/dtoOpDrugReturnCostTotal */
  getDtoOpDrugReturnCostTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/dtoOpDrugReturnCostTotal');
  }

  /** GET /api/pharmacyReportController/dtoOpDrugReturnPurchaseTotal */
  getDtoOpDrugReturnPurchaseTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/dtoOpDrugReturnPurchaseTotal');
  }

  /** GET /api/pharmacyReportController/dtoOpDrugReturnRetailTotal */
  getDtoOpDrugReturnRetailTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/dtoOpDrugReturnRetailTotal');
  }

  /** GET /api/pharmacyReportController/dtoOpDrugReturnTotal */
  getDtoOpDrugReturnTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/dtoOpDrugReturnTotal');
  }

  /** GET /api/pharmacyReportController/dtoStockConsumptionCostTotal */
  getDtoStockConsumptionCostTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/dtoStockConsumptionCostTotal');
  }

  /** GET /api/pharmacyReportController/dtoStockConsumptionPurchaseTotal */
  getDtoStockConsumptionPurchaseTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/dtoStockConsumptionPurchaseTotal');
  }

  /** GET /api/pharmacyReportController/dtoStockConsumptionRetailTotal */
  getDtoStockConsumptionRetailTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/dtoStockConsumptionRetailTotal');
  }

  /** GET /api/pharmacyReportController/expiryReportType */
  getExpiryReportType(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReportController/expiryReportType');
  }

  /** GET /api/pharmacyReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReportController/fromDate');
  }

  /** GET /api/pharmacyReportController/includeArchived */
  getIncludeArchived(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyReportController/includeArchived');
  }

  /** GET /api/pharmacyReportController/movementDateRange */
  getMovementDateRange(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReportController/movementDateRange');
  }

  /** POST /api/pharmacyReportController/navigateToDirectPurchaseSummeryReport */
  navigateToDirectPurchaseSummeryReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacyReportController/navigateToDirectPurchaseSummeryReport', null);
  }

  /** GET /api/pharmacyReportController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/netTotal');
  }

  /** GET /api/pharmacyReportController/opDrugReturnRowDtos */
  getOpDrugReturnRowDtos(): Observable<PharmacyReportControllerOpDrugReturnRowDtosView[]> {
    return this.http.get<PharmacyReportControllerOpDrugReturnRowDtosView[]>('/api/pharmacyReportController/opDrugReturnRowDtos');
  }

  /** GET /api/pharmacyReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacyReportController/paymentMethod');
  }

  /** GET /api/pharmacyReportController/quantity */
  getQuantity(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/quantity');
  }

  /** GET /api/pharmacyReportController/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReportController/reportType');
  }

  /** GET /api/pharmacyReportController/selectedDepartmentTypes */
  getSelectedDepartmentTypes(): Observable<DepartmentType[]> {
    return this.http.get<DepartmentType[]>('/api/pharmacyReportController/selectedDepartmentTypes');
  }

  /** GET /api/pharmacyReportController/sortType */
  getSortType(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReportController/sortType');
  }

  /** GET /api/pharmacyReportController/stockConsumptionItemDtos */
  getStockConsumptionItemDtos(): Observable<PharmacyReportControllerStockConsumptionItemDtosView[]> {
    return this.http.get<PharmacyReportControllerStockConsumptionItemDtosView[]>('/api/pharmacyReportController/stockConsumptionItemDtos');
  }

  /** GET /api/pharmacyReportController/stockCorrectionRows */
  getStockCorrectionRows(): Observable<PharmacyReportControllerStockCorrectionRowsView[]> {
    return this.http.get<PharmacyReportControllerStockCorrectionRowsView[]>('/api/pharmacyReportController/stockCorrectionRows');
  }

  /** GET /api/pharmacyReportController/stockCostValue */
  getStockCostValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/stockCostValue');
  }

  /** GET /api/pharmacyReportController/stockLedgerDtos */
  getStockLedgerDtos(): Observable<PharmacyReportControllerStockLedgerDtosView[]> {
    return this.http.get<PharmacyReportControllerStockLedgerDtosView[]>('/api/pharmacyReportController/stockLedgerDtos');
  }

  /** GET /api/pharmacyReportController/stockLedgerReportType */
  getStockLedgerReportType(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReportController/stockLedgerReportType');
  }

  /** GET /api/pharmacyReportController/stockPurchaseValue */
  getStockPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/stockPurchaseValue');
  }

  /** GET /api/pharmacyReportController/stockQty */
  getStockQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/stockQty');
  }

  /** GET /api/pharmacyReportController/stockSaleValue */
  getStockSaleValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/stockSaleValue');
  }

  /** GET /api/pharmacyReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReportController/toDate');
  }

  /** GET /api/pharmacyReportController/totalCostValue */
  getTotalCostValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/totalCostValue');
  }

  /** GET /api/pharmacyReportController/totalPurchaseValue */
  getTotalPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/totalPurchaseValue');
  }

  /** GET /api/pharmacyReportController/totalRetailValue */
  getTotalRetailValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/totalRetailValue');
  }

  /** GET /api/pharmacyReportController/totalSaleValue */
  getTotalSaleValue(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/totalSaleValue');
  }

  /** GET /api/pharmacyReportController/totalValueAtCostRate */
  getTotalValueAtCostRate(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/totalValueAtCostRate');
  }

  /** GET /api/pharmacyReportController/totalValueAtRetailRate */
  getTotalValueAtRetailRate(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReportController/totalValueAtRetailRate');
  }

  /** POST /api/pharmacyReportController/updateDateRange */
  updateDateRange(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyReportController/updateDateRange', body);
  }

  /** POST /api/pharmacyReportController/updateMovementDateRange */
  updateMovementDateRange(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyReportController/updateMovementDateRange', body);
  }
}
