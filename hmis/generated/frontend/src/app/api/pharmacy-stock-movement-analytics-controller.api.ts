// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyStockMovementAnalyticsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class PharmacyStockMovementAnalyticsControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** POST /api/pharmacyStockMovementAnalyticsController/clearBatchFilter */
  clearBatchFilter(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/pharmacyStockMovementAnalyticsController/clearBatchFilter', null, { headers, observe: 'response' }));
  }

  /** POST /api/pharmacyStockMovementAnalyticsController/navigateToStockMovementTimeline */
  navigateToStockMovementTimeline(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/pharmacyStockMovementAnalyticsController/navigateToStockMovementTimeline', null, { headers, observe: 'response' }));
  }

  /** GET /api/pharmacyStockMovementAnalyticsController/scopeLabel1 */
  getScopeLabel1(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/pharmacyStockMovementAnalyticsController/scopeLabel1', { headers, observe: 'response' }));
  }

  /** GET /api/pharmacyStockMovementAnalyticsController/scopeLabel2 */
  getScopeLabel2(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/pharmacyStockMovementAnalyticsController/scopeLabel2', { headers, observe: 'response' }));
  }

  /** GET /api/pharmacyStockMovementAnalyticsController/scopeLabel3 */
  getScopeLabel3(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/pharmacyStockMovementAnalyticsController/scopeLabel3', { headers, observe: 'response' }));
  }
}
