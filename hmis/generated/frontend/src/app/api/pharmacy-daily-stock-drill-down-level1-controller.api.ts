// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyDailyStockDrillDownLevel1Controller`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillTypeAtomic } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyDailyStockDrillDownLevel1ControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyDailyStockDrillDownLevel1Controller/availableAtomics */
  getAvailableAtomics(): Observable<BillTypeAtomic[]> {
    return this.http.get<BillTypeAtomic[]>('/api/pharmacyDailyStockDrillDownLevel1Controller/availableAtomics');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel1Controller/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyDailyStockDrillDownLevel1Controller/fromDate');
  }

  /** POST /api/pharmacyDailyStockDrillDownLevel1Controller/navigateToLevel1 */
  navigateToLevel1(): Observable<void> {
    return this.http.post<void>('/api/pharmacyDailyStockDrillDownLevel1Controller/navigateToLevel1', null);
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel1Controller/selectedAtomics */
  getSelectedAtomics(): Observable<BillTypeAtomic[]> {
    return this.http.get<BillTypeAtomic[]>('/api/pharmacyDailyStockDrillDownLevel1Controller/selectedAtomics');
  }

  /** GET /api/pharmacyDailyStockDrillDownLevel1Controller/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyDailyStockDrillDownLevel1Controller/toDate');
  }
}
