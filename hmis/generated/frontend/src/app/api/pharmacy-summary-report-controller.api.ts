// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySummaryReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillClassType, BillType, BillTypeAtomic, PharmacySummaryReportControllerBundleReportView, ReportViewType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySummaryReportControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/pharmacySummaryReportController/addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData */
  addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData(): Observable<void> {
    return this.http.post<void>('/api/pharmacySummaryReportController/addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData', null);
  }

  /** POST /api/pharmacySummaryReportController/addFinancialDetailsForPharmacySaleBillsFromBillItemData */
  addFinancialDetailsForPharmacySaleBillsFromBillItemData(): Observable<void> {
    return this.http.post<void>('/api/pharmacySummaryReportController/addFinancialDetailsForPharmacySaleBillsFromBillItemData', null);
  }

  /** GET /api/pharmacySummaryReportController/billClassType */
  getBillClassType(): Observable<BillClassType> {
    return this.http.get<BillClassType>('/api/pharmacySummaryReportController/billClassType');
  }

  /** GET /api/pharmacySummaryReportController/billType */
  getBillType(): Observable<BillType> {
    return this.http.get<BillType>('/api/pharmacySummaryReportController/billType');
  }

  /** GET /api/pharmacySummaryReportController/billTypeAtomic */
  getBillTypeAtomic(): Observable<BillTypeAtomic> {
    return this.http.get<BillTypeAtomic>('/api/pharmacySummaryReportController/billTypeAtomic');
  }

  /** GET /api/pharmacySummaryReportController/bundleReport */
  getBundleReport(): Observable<PharmacySummaryReportControllerBundleReportView> {
    return this.http.get<PharmacySummaryReportControllerBundleReportView>('/api/pharmacySummaryReportController/bundleReport');
  }

  /** GET /api/pharmacySummaryReportController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/pharmacySummaryReportController/discount');
  }

  /** GET /api/pharmacySummaryReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacySummaryReportController/fromDate');
  }

  /** POST /api/pharmacySummaryReportController/navigateToAllItemMovementSummary */
  navigateToAllItemMovementSummary(): Observable<void> {
    return this.http.post<void>('/api/pharmacySummaryReportController/navigateToAllItemMovementSummary', null);
  }

  /** POST /api/pharmacySummaryReportController/navigateToBillTypeIncome */
  navigateToBillTypeIncome(): Observable<void> {
    return this.http.post<void>('/api/pharmacySummaryReportController/navigateToBillTypeIncome', null);
  }

  /** POST /api/pharmacySummaryReportController/navigateToDailyStockValuesReport */
  navigateToDailyStockValuesReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacySummaryReportController/navigateToDailyStockValuesReport', null);
  }

  /** POST /api/pharmacySummaryReportController/navigateToF9bReport */
  navigateToF9bReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacySummaryReportController/navigateToF9bReport', null);
  }

  /** POST /api/pharmacySummaryReportController/navigateToPharmacyIncomeAndCostReport */
  navigateToPharmacyIncomeAndCostReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacySummaryReportController/navigateToPharmacyIncomeAndCostReport', null);
  }

  /** POST /api/pharmacySummaryReportController/navigateToPharmacyIncomeReport */
  navigateToPharmacyIncomeReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacySummaryReportController/navigateToPharmacyIncomeReport', null);
  }

  /** POST /api/pharmacySummaryReportController/navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport */
  navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacySummaryReportController/navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport', null);
  }

  /** POST /api/pharmacySummaryReportController/navigateToPharmacyProcurementReport */
  navigateToPharmacyProcurementReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacySummaryReportController/navigateToPharmacyProcurementReport', null);
  }

  /** GET /api/pharmacySummaryReportController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySummaryReportController/netTotal');
  }

  /** GET /api/pharmacySummaryReportController/pharmacyMovementOutBillTypes */
  getPharmacyMovementOutBillTypes(): Observable<BillTypeAtomic[]> {
    return this.http.get<BillTypeAtomic[]>('/api/pharmacySummaryReportController/pharmacyMovementOutBillTypes');
  }

  /** GET /api/pharmacySummaryReportController/reportViewType */
  getReportViewType(): Observable<ReportViewType> {
    return this.http.get<ReportViewType>('/api/pharmacySummaryReportController/reportViewType');
  }

  /** GET /api/pharmacySummaryReportController/reportViewTypes */
  getReportViewTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/pharmacySummaryReportController/reportViewTypes');
  }

  /** GET /api/pharmacySummaryReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacySummaryReportController/toDate');
  }

  /** GET /api/pharmacySummaryReportController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySummaryReportController/total');
  }
}
