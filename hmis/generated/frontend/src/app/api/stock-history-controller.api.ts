// Typed client of the REST endpoints that replace the JSF backing bean `stockHistoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DepartmentType, StockHistoryControllerPharmacyStockHistoriesArchiveView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StockHistoryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/stockHistoryController/departmentType */
  getDepartmentType(): Observable<DepartmentType> {
    return this.http.get<DepartmentType>('/api/stockHistoryController/departmentType');
  }

  /** GET /api/stockHistoryController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/stockHistoryController/fromDate');
  }

  /** GET /api/stockHistoryController/historyDate */
  getHistoryDate(): Observable<string> {
    return this.http.get<string>('/api/stockHistoryController/historyDate');
  }

  /** GET /api/stockHistoryController/includeArchived */
  getIncludeArchived(): Observable<boolean> {
    return this.http.get<boolean>('/api/stockHistoryController/includeArchived');
  }

  /** POST /api/stockHistoryController/navigateToViewStockHistoryById */
  navigateToViewStockHistoryById(params: { id: number }): Observable<void> {
    return this.http.post<void>('/api/stockHistoryController/navigateToViewStockHistoryById', null, { params: query(params) });
  }

  /** GET /api/stockHistoryController/pharmacyStockHistoriesArchive */
  getPharmacyStockHistoriesArchive(): Observable<StockHistoryControllerPharmacyStockHistoriesArchiveView[]> {
    return this.http.get<StockHistoryControllerPharmacyStockHistoriesArchiveView[]>('/api/stockHistoryController/pharmacyStockHistoriesArchive');
  }

  /** GET /api/stockHistoryController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/stockHistoryController/toDate');
  }

  /** GET /api/stockHistoryController/totalStockPurchaseValue */
  getTotalStockPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/stockHistoryController/totalStockPurchaseValue');
  }

  /** GET /api/stockHistoryController/totalStockSaleValue */
  getTotalStockSaleValue(): Observable<number> {
    return this.http.get<number>('/api/stockHistoryController/totalStockSaleValue');
  }

  /** POST /api/stockHistoryController/viewPharmacyStockHistory */
  viewPharmacyStockHistory(): Observable<void> {
    return this.http.post<void>('/api/stockHistoryController/viewPharmacyStockHistory', null);
  }
}
