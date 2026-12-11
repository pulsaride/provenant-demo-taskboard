// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyDailyStockReportOptimizedController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyDailyStockReportOptimizedControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyDailyStockReportOptimizedController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyDailyStockReportOptimizedController/fromDate');
  }

  /** POST /api/pharmacyDailyStockReportOptimizedController/navigateToDailyStockReport */
  navigateToDailyStockReport(): Observable<void> {
    return this.http.post<void>('/api/pharmacyDailyStockReportOptimizedController/navigateToDailyStockReport', null);
  }
}
