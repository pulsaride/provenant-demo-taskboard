// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyStockTakeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyStockTakeControllerUnmatchedRowsView, PharmacyStockTakeControllerVarianceDetailedRowsView, PharmacyStockTakeControllerVarianceRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyStockTakeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyStockTakeController/comments */
  getComments(): Observable<string> {
    return this.http.get<string>('/api/pharmacyStockTakeController/comments');
  }

  /** GET /api/pharmacyStockTakeController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyStockTakeController/fromDate');
  }

  /** POST /api/pharmacyStockTakeController/gotoViewVarianceById */
  gotoViewVarianceById(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyStockTakeController/gotoViewVarianceById', null, { params: query(params) });
  }

  /** GET /api/pharmacyStockTakeController/includeZeroStockBatches */
  getIncludeZeroStockBatches(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyStockTakeController/includeZeroStockBatches');
  }

  /** POST /api/pharmacyStockTakeController/navigateToManageStockTakings */
  navigateToManageStockTakings(): Observable<void> {
    return this.http.post<void>('/api/pharmacyStockTakeController/navigateToManageStockTakings', null);
  }

  /** POST /api/pharmacyStockTakeController/navigateToPendingPhysicalCountApprovals */
  navigateToPendingPhysicalCountApprovals(): Observable<void> {
    return this.http.post<void>('/api/pharmacyStockTakeController/navigateToPendingPhysicalCountApprovals', null);
  }

  /** POST /api/pharmacyStockTakeController/navigateToStartNewStockTaking */
  navigateToStartNewStockTaking(): Observable<void> {
    return this.http.post<void>('/api/pharmacyStockTakeController/navigateToStartNewStockTaking', null);
  }

  /** POST /api/pharmacyStockTakeController/navigateToUploadAdjustmentsById */
  navigateToUploadAdjustmentsById(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyStockTakeController/navigateToUploadAdjustmentsById', null, { params: query(params) });
  }

  /** POST /api/pharmacyStockTakeController/parseAndPersistNavigate */
  parseAndPersistNavigate(): Observable<void> {
    return this.http.post<void>('/api/pharmacyStockTakeController/parseAndPersistNavigate', null);
  }

  /** POST /api/pharmacyStockTakeController/settleStockCount */
  settleStockCount(): Observable<void> {
    return this.http.post<void>('/api/pharmacyStockTakeController/settleStockCount', null);
  }

  /** GET /api/pharmacyStockTakeController/snapshotCostTotal */
  getSnapshotCostTotal(params: { billId?: number | null } = {}): Observable<number> {
    return this.http.get<number>('/api/pharmacyStockTakeController/snapshotCostTotal', { params: query(params) });
  }

  /** GET /api/pharmacyStockTakeController/snapshotPurchaseTotal */
  getSnapshotPurchaseTotal(params: { billId?: number | null } = {}): Observable<number> {
    return this.http.get<number>('/api/pharmacyStockTakeController/snapshotPurchaseTotal', { params: query(params) });
  }

  /** GET /api/pharmacyStockTakeController/snapshotRetailTotal */
  getSnapshotRetailTotal(params: { billId?: number | null } = {}): Observable<number> {
    return this.http.get<number>('/api/pharmacyStockTakeController/snapshotRetailTotal', { params: query(params) });
  }

  /** GET /api/pharmacyStockTakeController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyStockTakeController/toDate');
  }

  /** GET /api/pharmacyStockTakeController/unmatchedRows */
  getUnmatchedRows(): Observable<PharmacyStockTakeControllerUnmatchedRowsView[]> {
    return this.http.get<PharmacyStockTakeControllerUnmatchedRowsView[]>('/api/pharmacyStockTakeController/unmatchedRows');
  }

  /** GET /api/pharmacyStockTakeController/varianceDetailedRows */
  getVarianceDetailedRows(): Observable<PharmacyStockTakeControllerVarianceDetailedRowsView[]> {
    return this.http.get<PharmacyStockTakeControllerVarianceDetailedRowsView[]>('/api/pharmacyStockTakeController/varianceDetailedRows');
  }

  /** GET /api/pharmacyStockTakeController/varianceDetailedTotalQtyVariance */
  getVarianceDetailedTotalQtyVariance(): Observable<number> {
    return this.http.get<number>('/api/pharmacyStockTakeController/varianceDetailedTotalQtyVariance');
  }

  /** GET /api/pharmacyStockTakeController/varianceDetailedTotalValueVarianceAtCostRate */
  getVarianceDetailedTotalValueVarianceAtCostRate(): Observable<number> {
    return this.http.get<number>('/api/pharmacyStockTakeController/varianceDetailedTotalValueVarianceAtCostRate');
  }

  /** GET /api/pharmacyStockTakeController/varianceDetailedTotalValueVarianceAtPurchaseRate */
  getVarianceDetailedTotalValueVarianceAtPurchaseRate(): Observable<number> {
    return this.http.get<number>('/api/pharmacyStockTakeController/varianceDetailedTotalValueVarianceAtPurchaseRate');
  }

  /** GET /api/pharmacyStockTakeController/varianceDetailedTotalValueVarianceAtRetailRate */
  getVarianceDetailedTotalValueVarianceAtRetailRate(): Observable<number> {
    return this.http.get<number>('/api/pharmacyStockTakeController/varianceDetailedTotalValueVarianceAtRetailRate');
  }

  /** GET /api/pharmacyStockTakeController/varianceRows */
  getVarianceRows(): Observable<PharmacyStockTakeControllerVarianceRowsView[]> {
    return this.http.get<PharmacyStockTakeControllerVarianceRowsView[]>('/api/pharmacyStockTakeController/varianceRows');
  }

  /** POST /api/pharmacyStockTakeController/viewPhysicalCountById */
  viewPhysicalCountById(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyStockTakeController/viewPhysicalCountById', null, { params: query(params) });
  }

  /** POST /api/pharmacyStockTakeController/viewSnapshotById */
  viewSnapshotById(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyStockTakeController/viewSnapshotById', null, { params: query(params) });
  }

  /** GET /api/pharmacyStockTakeController/zeroStockBatchLimit */
  getZeroStockBatchLimit(): Observable<number> {
    return this.http.get<number>('/api/pharmacyStockTakeController/zeroStockBatchLimit');
  }
}
