// Typed client of the REST endpoints that replace the JSF backing bean `itemBatchArchivalController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ItemBatchArchivalControllerLastResultView, ItemBatchArchivalControllerTrackerView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ItemBatchArchivalControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/itemBatchArchivalController/batchSize */
  getBatchSize(): Observable<number> {
    return this.http.get<number>('/api/itemBatchArchivalController/batchSize');
  }

  /** GET /api/itemBatchArchivalController/candidateCount */
  getCandidateCount(): Observable<number> {
    return this.http.get<number>('/api/itemBatchArchivalController/candidateCount');
  }

  /** GET /api/itemBatchArchivalController/cutoffDate */
  getCutoffDate(): Observable<string> {
    return this.http.get<string>('/api/itemBatchArchivalController/cutoffDate');
  }

  /** GET /api/itemBatchArchivalController/dryRun */
  getDryRun(): Observable<boolean> {
    return this.http.get<boolean>('/api/itemBatchArchivalController/dryRun');
  }

  /** GET /api/itemBatchArchivalController/lastResult */
  getLastResult(): Observable<ItemBatchArchivalControllerLastResultView> {
    return this.http.get<ItemBatchArchivalControllerLastResultView>('/api/itemBatchArchivalController/lastResult');
  }

  /** GET /api/itemBatchArchivalController/maxBatches */
  getMaxBatches(): Observable<number> {
    return this.http.get<number>('/api/itemBatchArchivalController/maxBatches');
  }

  /** POST /api/itemBatchArchivalController/navigateToArchiveItemBatch */
  navigateToArchiveItemBatch(): Observable<void> {
    return this.http.post<void>('/api/itemBatchArchivalController/navigateToArchiveItemBatch', null);
  }

  /** GET /api/itemBatchArchivalController/tracker */
  getTracker(): Observable<ItemBatchArchivalControllerTrackerView> {
    return this.http.get<ItemBatchArchivalControllerTrackerView>('/api/itemBatchArchivalController/tracker');
  }
}
