// Typed client of the REST endpoints that replace the JSF backing bean `collectingCentreController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CollectingCentreControllerBillView, CollectingCentreControllerFixAllRemainingRecordsRequest, CollectingCentreControllerFixEndingBalanceRequest, CollectingCentreControllerFixStartingBalanceFromLastEntryRequest, CollectingCentreControllerSaveAgentHistoryAndNavigateBackToCcStatementRequest, CollectingCentreControllerSaveAgentHistoryAndNavigateToNextRecordRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CollectingCentreControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/collectingCentreController/bill */
  getBill(): Observable<CollectingCentreControllerBillView> {
    return this.http.get<CollectingCentreControllerBillView>('/api/collectingCentreController/bill');
  }

  /** GET /api/collectingCentreController/collectingCentrePaymentMethod */
  getCollectingCentrePaymentMethod(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/collectingCentreController/collectingCentrePaymentMethod');
  }

  /** POST /api/collectingCentreController/fixAllRemainingRecords */
  fixAllRemainingRecords(body: CollectingCentreControllerFixAllRemainingRecordsRequest): Observable<void> {
    return this.http.post<void>('/api/collectingCentreController/fixAllRemainingRecords', body);
  }

  /** POST /api/collectingCentreController/fixEndingBalance */
  fixEndingBalance(body: CollectingCentreControllerFixEndingBalanceRequest): Observable<void> {
    return this.http.post<void>('/api/collectingCentreController/fixEndingBalance', body);
  }

  /** POST /api/collectingCentreController/fixStartingBalanceFromLastEntry */
  fixStartingBalanceFromLastEntry(body: CollectingCentreControllerFixStartingBalanceFromLastEntryRequest): Observable<void> {
    return this.http.post<void>('/api/collectingCentreController/fixStartingBalanceFromLastEntry', body);
  }

  /** POST /api/collectingCentreController/saveAgentHistoryAndNavigateBackToCcStatement */
  saveAgentHistoryAndNavigateBackToCcStatement(body: CollectingCentreControllerSaveAgentHistoryAndNavigateBackToCcStatementRequest): Observable<void> {
    return this.http.post<void>('/api/collectingCentreController/saveAgentHistoryAndNavigateBackToCcStatement', body);
  }

  /** POST /api/collectingCentreController/saveAgentHistoryAndNavigateToNextRecord */
  saveAgentHistoryAndNavigateToNextRecord(body: CollectingCentreControllerSaveAgentHistoryAndNavigateToNextRecordRequest): Observable<void> {
    return this.http.post<void>('/api/collectingCentreController/saveAgentHistoryAndNavigateToNextRecord', body);
  }
}
