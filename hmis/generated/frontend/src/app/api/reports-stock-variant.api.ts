// Typed client of the REST endpoints that replace the JSF backing bean `reportsStockVariant`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReportsStockVariantRecordedBillAfterView, ReportsStockVariantRecordedBillView, ReportsStockVariantRecordsAfterView, ReportsStockVariantRecordsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReportsStockVariantApi {
  private readonly http = inject(HttpClient);

  /** POST /api/reportsStockVariant/fillCategoryStocksAfter */
  fillCategoryStocksAfter(): Observable<void> {
    return this.http.post<void>('/api/reportsStockVariant/fillCategoryStocksAfter', null);
  }

  /** GET /api/reportsStockVariant/recordedBill */
  getRecordedBill(): Observable<ReportsStockVariantRecordedBillView> {
    return this.http.get<ReportsStockVariantRecordedBillView>('/api/reportsStockVariant/recordedBill');
  }

  /** GET /api/reportsStockVariant/recordedBillAfter */
  getRecordedBillAfter(): Observable<ReportsStockVariantRecordedBillAfterView> {
    return this.http.get<ReportsStockVariantRecordedBillAfterView>('/api/reportsStockVariant/recordedBillAfter');
  }

  /** GET /api/reportsStockVariant/records */
  getRecords(): Observable<ReportsStockVariantRecordsView[]> {
    return this.http.get<ReportsStockVariantRecordsView[]>('/api/reportsStockVariant/records');
  }

  /** GET /api/reportsStockVariant/recordsAfter */
  getRecordsAfter(): Observable<ReportsStockVariantRecordsAfterView[]> {
    return this.http.get<ReportsStockVariantRecordsAfterView[]>('/api/reportsStockVariant/recordsAfter');
  }

  /** POST /api/reportsStockVariant/saveRecordAfter */
  saveRecordAfter(): Observable<void> {
    return this.http.post<void>('/api/reportsStockVariant/saveRecordAfter', null);
  }

  /** GET /api/reportsStockVariant/systemStockValue */
  getSystemStockValue(): Observable<number> {
    return this.http.get<number>('/api/reportsStockVariant/systemStockValue');
  }

  /** GET /api/reportsStockVariant/systemStockValueAfter */
  getSystemStockValueAfter(): Observable<number> {
    return this.http.get<number>('/api/reportsStockVariant/systemStockValueAfter');
  }
}
