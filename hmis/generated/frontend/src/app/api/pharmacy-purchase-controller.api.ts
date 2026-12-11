// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyPurchaseController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyPurchaseControllerBillExpensesView, ReportViewType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyPurchaseControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyPurchaseController/billExpenses */
  getBillExpenses(): Observable<PharmacyPurchaseControllerBillExpensesView[]> {
    return this.http.get<PharmacyPurchaseControllerBillExpensesView[]>('/api/pharmacyPurchaseController/billExpenses');
  }

  /** POST /api/pharmacyPurchaseController/calculatePurchaseRateAndWholesaleRateFromRetailRate */
  calculatePurchaseRateAndWholesaleRateFromRetailRate(): Observable<void> {
    return this.http.post<void>('/api/pharmacyPurchaseController/calculatePurchaseRateAndWholesaleRateFromRetailRate', null);
  }

  /** GET /api/pharmacyPurchaseController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyPurchaseController/fromDate');
  }

  /** POST /api/pharmacyPurchaseController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/pharmacyPurchaseController/makeNull', null);
  }

  /** POST /api/pharmacyPurchaseController/navigateToAddNewPharmacyWholesaleDirectPurchaseBill */
  navigateToAddNewPharmacyWholesaleDirectPurchaseBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacyPurchaseController/navigateToAddNewPharmacyWholesaleDirectPurchaseBill', null);
  }

  /** POST /api/pharmacyPurchaseController/navigateToItemWiseProcurementReport */
  navigateToItemWiseProcurementReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacyPurchaseController/navigateToItemWiseProcurementReport', null);
  }

  /** GET /api/pharmacyPurchaseController/reportType */
  getReportType(): Observable<ReportViewType> {
    return this.http.get<ReportViewType>('/api/pharmacyPurchaseController/reportType');
  }

  /** GET /api/pharmacyPurchaseController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyPurchaseController/toDate');
  }

  /** GET /api/pharmacyPurchaseController/warningMessage */
  getWarningMessage(): Observable<string> {
    return this.http.get<string>('/api/pharmacyPurchaseController/warningMessage');
  }
}
