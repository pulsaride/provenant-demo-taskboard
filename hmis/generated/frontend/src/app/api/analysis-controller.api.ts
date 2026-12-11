// Typed client of the REST endpoints that replace the JSF backing bean `analysisController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillTypeAtomic } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AnalysisControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/analysisController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/analysisController/fromDate');
  }

  /** GET /api/analysisController/getUniqueBillTypes */
  getGetUniqueBillTypes(): Observable<BillTypeAtomic[]> {
    return this.http.get<BillTypeAtomic[]>('/api/analysisController/getUniqueBillTypes');
  }

  /** POST /api/analysisController/navigateToDailyBillTypeCounts */
  navigateToDailyBillTypeCounts(): Observable<void> {
    return this.http.post<void>('/api/analysisController/navigateToDailyBillTypeCounts', null);
  }

  /** GET /api/analysisController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/analysisController/toDate');
  }
}
