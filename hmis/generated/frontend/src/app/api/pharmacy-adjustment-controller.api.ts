// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyAdjustmentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyAdjustmentControllerCostRateStockDtosView, PharmacyAdjustmentControllerFillDepartmentAdjustmentByBillItemRequest, PharmacyAdjustmentControllerFillExpiryDateAdjustmentReportRequest, PharmacyAdjustmentControllerRetailRateStockDtosView, PharmacyAdjustmentControllerSelectedStockDtoView, PharmacyAdjustmentControllerTransferAllDepartmentStockAsAdjustmentRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyAdjustmentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyAdjustmentController/approvedRequestsFromDate */
  getApprovedRequestsFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyAdjustmentController/approvedRequestsFromDate');
  }

  /** GET /api/pharmacyAdjustmentController/approvedRequestsToDate */
  getApprovedRequestsToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyAdjustmentController/approvedRequestsToDate');
  }

  /** GET /api/pharmacyAdjustmentController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacyAdjustmentController/comment');
  }

  /** GET /api/pharmacyAdjustmentController/costRateStockDtos */
  getCostRateStockDtos(): Observable<PharmacyAdjustmentControllerCostRateStockDtosView[]> {
    return this.http.get<PharmacyAdjustmentControllerCostRateStockDtosView[]>('/api/pharmacyAdjustmentController/costRateStockDtos');
  }

  /** GET /api/pharmacyAdjustmentController/exDate */
  getExDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyAdjustmentController/exDate');
  }

  /** POST /api/pharmacyAdjustmentController/fillAmpStocks */
  fillAmpStocks(): Observable<void> {
    return this.http.post<void>('/api/pharmacyAdjustmentController/fillAmpStocks', null);
  }

  /** POST /api/pharmacyAdjustmentController/fillDepartmentAdjustmentByBillItem */
  fillDepartmentAdjustmentByBillItem(body: PharmacyAdjustmentControllerFillDepartmentAdjustmentByBillItemRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyAdjustmentController/fillDepartmentAdjustmentByBillItem', body);
  }

  /** POST /api/pharmacyAdjustmentController/fillExpiryDateAdjustmentReport */
  fillExpiryDateAdjustmentReport(body: PharmacyAdjustmentControllerFillExpiryDateAdjustmentReportRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyAdjustmentController/fillExpiryDateAdjustmentReport', body);
  }

  /** GET /api/pharmacyAdjustmentController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyAdjustmentController/fromDate');
  }

  /** POST /api/pharmacyAdjustmentController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/pharmacyAdjustmentController/makeNull', null);
  }

  /** GET /api/pharmacyAdjustmentController/manualAdjust */
  getManualAdjust(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyAdjustmentController/manualAdjust');
  }

  /** POST /api/pharmacyAdjustmentController/navigateToViewReportOnItemviceAdjustments */
  navigateToViewReportOnItemviceAdjustments(): Observable<void> {
    return this.http.post<void>('/api/pharmacyAdjustmentController/navigateToViewReportOnItemviceAdjustments', null);
  }

  /** GET /api/pharmacyAdjustmentController/newBatchCostRate */
  getNewBatchCostRate(): Observable<number> {
    return this.http.get<number>('/api/pharmacyAdjustmentController/newBatchCostRate');
  }

  /** GET /api/pharmacyAdjustmentController/newBatchExpiry */
  getNewBatchExpiry(): Observable<string> {
    return this.http.get<string>('/api/pharmacyAdjustmentController/newBatchExpiry');
  }

  /** GET /api/pharmacyAdjustmentController/newBatchNo */
  getNewBatchNo(): Observable<string> {
    return this.http.get<string>('/api/pharmacyAdjustmentController/newBatchNo');
  }

  /** GET /api/pharmacyAdjustmentController/newBatchPurchaseRate */
  getNewBatchPurchaseRate(): Observable<number> {
    return this.http.get<number>('/api/pharmacyAdjustmentController/newBatchPurchaseRate');
  }

  /** GET /api/pharmacyAdjustmentController/newBatchRetailRate */
  getNewBatchRetailRate(): Observable<number> {
    return this.http.get<number>('/api/pharmacyAdjustmentController/newBatchRetailRate');
  }

  /** GET /api/pharmacyAdjustmentController/newBatchWholesaleRate */
  getNewBatchWholesaleRate(): Observable<number> {
    return this.http.get<number>('/api/pharmacyAdjustmentController/newBatchWholesaleRate');
  }

  /** POST /api/pharmacyAdjustmentController/prepareForNewBatchCreation */
  prepareForNewBatchCreation(): Observable<void> {
    return this.http.post<void>('/api/pharmacyAdjustmentController/prepareForNewBatchCreation', null);
  }

  /** GET /api/pharmacyAdjustmentController/qty */
  getQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyAdjustmentController/qty');
  }

  /** GET /api/pharmacyAdjustmentController/retailRateStockDtos */
  getRetailRateStockDtos(): Observable<PharmacyAdjustmentControllerRetailRateStockDtosView[]> {
    return this.http.get<PharmacyAdjustmentControllerRetailRateStockDtosView[]>('/api/pharmacyAdjustmentController/retailRateStockDtos');
  }

  /** GET /api/pharmacyAdjustmentController/selectedStockDto */
  getSelectedStockDto(): Observable<PharmacyAdjustmentControllerSelectedStockDtoView> {
    return this.http.get<PharmacyAdjustmentControllerSelectedStockDtoView>('/api/pharmacyAdjustmentController/selectedStockDto');
  }

  /** GET /api/pharmacyAdjustmentController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyAdjustmentController/toDate');
  }

  /** GET /api/pharmacyAdjustmentController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacyAdjustmentController/total');
  }

  /** POST /api/pharmacyAdjustmentController/transferAllDepartmentStockAsAdjustment */
  transferAllDepartmentStockAsAdjustment(body: PharmacyAdjustmentControllerTransferAllDepartmentStockAsAdjustmentRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyAdjustmentController/transferAllDepartmentStockAsAdjustment', body);
  }

  /** GET /api/pharmacyAdjustmentController/wsr */
  getWsr(): Observable<number> {
    return this.http.get<number>('/api/pharmacyAdjustmentController/wsr');
  }
}
