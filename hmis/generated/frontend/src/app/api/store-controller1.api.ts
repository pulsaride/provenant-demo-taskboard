// Typed client of the REST endpoints that replace the JSF backing bean `storeController1`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreController1AverageByDateRequest, StoreController1AverageByMonthRequest, StoreController1CreateTableRequest, StoreController1PharmacyItemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreController1Api {
  private readonly http = inject(HttpClient);

  /** POST /api/storeController1/averageByDate */
  averageByDate(body: StoreController1AverageByDateRequest): Observable<void> {
    return this.http.post<void>('/api/storeController1/averageByDate', body);
  }

  /** POST /api/storeController1/averageByMonth */
  averageByMonth(body: StoreController1AverageByMonthRequest): Observable<void> {
    return this.http.post<void>('/api/storeController1/averageByMonth', body);
  }

  /** POST /api/storeController1/createTable */
  createTable(body: StoreController1CreateTableRequest): Observable<void> {
    return this.http.post<void>('/api/storeController1/createTable', body);
  }

  /** GET /api/storeController1/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/storeController1/fromDate');
  }

  /** GET /api/storeController1/grantBhtIssueQty */
  getGrantBhtIssueQty(): Observable<number> {
    return this.http.get<number>('/api/storeController1/grantBhtIssueQty');
  }

  /** GET /api/storeController1/grantBhtValue */
  getGrantBhtValue(): Observable<number> {
    return this.http.get<number>('/api/storeController1/grantBhtValue');
  }

  /** GET /api/storeController1/grantSaleQty */
  getGrantSaleQty(): Observable<number> {
    return this.http.get<number>('/api/storeController1/grantSaleQty');
  }

  /** GET /api/storeController1/grantSaleValue */
  getGrantSaleValue(): Observable<number> {
    return this.http.get<number>('/api/storeController1/grantSaleValue');
  }

  /** GET /api/storeController1/grantStock */
  getGrantStock(): Observable<number> {
    return this.http.get<number>('/api/storeController1/grantStock');
  }

  /** GET /api/storeController1/pharmacyItem */
  getPharmacyItem(): Observable<StoreController1PharmacyItemView> {
    return this.http.get<StoreController1PharmacyItemView>('/api/storeController1/pharmacyItem');
  }

  /** GET /api/storeController1/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/storeController1/toDate');
  }
}
