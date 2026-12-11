// Typed client of the REST endpoints that replace the JSF backing bean `stockHistoryArchivalController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StockHistoryArchivalControllerLastResultView, StockHistoryArchivalControllerTrackerView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StockHistoryArchivalControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/stockHistoryArchivalController/batchSize */
  getBatchSize(): Observable<number> {
    return this.http.get<number>('/api/stockHistoryArchivalController/batchSize');
  }

  /** GET /api/stockHistoryArchivalController/candidateCount */
  getCandidateCount(): Observable<number> {
    return this.http.get<number>('/api/stockHistoryArchivalController/candidateCount');
  }

  /** GET /api/stockHistoryArchivalController/cutoffDate */
  getCutoffDate(): Observable<string> {
    return this.http.get<string>('/api/stockHistoryArchivalController/cutoffDate');
  }

  /** GET /api/stockHistoryArchivalController/dryRun */
  getDryRun(): Observable<boolean> {
    return this.http.get<boolean>('/api/stockHistoryArchivalController/dryRun');
  }

  /** GET /api/stockHistoryArchivalController/lastResult */
  getLastResult(): Observable<StockHistoryArchivalControllerLastResultView> {
    return this.http.get<StockHistoryArchivalControllerLastResultView>('/api/stockHistoryArchivalController/lastResult');
  }

  /** GET /api/stockHistoryArchivalController/maxBatches */
  getMaxBatches(): Observable<number> {
    return this.http.get<number>('/api/stockHistoryArchivalController/maxBatches');
  }

  /** POST /api/stockHistoryArchivalController/navigateToArchiveStockHistory */
  navigateToArchiveStockHistory(): Observable<void> {
    return this.http.post<void>('/api/stockHistoryArchivalController/navigateToArchiveStockHistory', null);
  }

  /** GET /api/stockHistoryArchivalController/retentionDays */
  getRetentionDays(): Observable<number> {
    return this.http.get<number>('/api/stockHistoryArchivalController/retentionDays');
  }

  /** GET /api/stockHistoryArchivalController/tracker */
  getTracker(): Observable<StockHistoryArchivalControllerTrackerView> {
    return this.http.get<StockHistoryArchivalControllerTrackerView>('/api/stockHistoryArchivalController/tracker');
  }
}
