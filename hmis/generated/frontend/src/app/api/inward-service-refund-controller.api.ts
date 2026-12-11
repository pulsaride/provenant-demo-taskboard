// Typed client of the REST endpoints that replace the JSF backing bean `inwardServiceRefundController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardServiceRefundControllerCalculateRefundTotalRequest, InwardServiceRefundControllerNavigateBackToInpatientProfileRequest, InwardServiceRefundControllerNavigateBackToReprintRequest, InwardServiceRefundControllerNavigateToInwardServiceSearchRequest, InwardServiceRefundControllerRefundInwardServiceBillRequest } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class InwardServiceRefundControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** POST /api/inwardServiceRefundController/calculateRefundTotal */
  calculateRefundTotal(body: InwardServiceRefundControllerCalculateRefundTotalRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/inwardServiceRefundController/calculateRefundTotal', body, { headers, observe: 'response' }));
  }

  /** POST /api/inwardServiceRefundController/navigateBackToInpatientProfile */
  navigateBackToInpatientProfile(body: InwardServiceRefundControllerNavigateBackToInpatientProfileRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/inwardServiceRefundController/navigateBackToInpatientProfile', body, { headers, observe: 'response' }));
  }

  /** POST /api/inwardServiceRefundController/navigateBackToReprint */
  navigateBackToReprint(body: InwardServiceRefundControllerNavigateBackToReprintRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/inwardServiceRefundController/navigateBackToReprint', body, { headers, observe: 'response' }));
  }

  /** POST /api/inwardServiceRefundController/navigateToInwardServiceSearch */
  navigateToInwardServiceSearch(body: InwardServiceRefundControllerNavigateToInwardServiceSearchRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/inwardServiceRefundController/navigateToInwardServiceSearch', body, { headers, observe: 'response' }));
  }

  /** GET /api/inwardServiceRefundController/refundAmount */
  getRefundAmount(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/inwardServiceRefundController/refundAmount', { headers, observe: 'response' }));
  }

  /** POST /api/inwardServiceRefundController/refundInwardServiceBill */
  refundInwardServiceBill(body: InwardServiceRefundControllerRefundInwardServiceBillRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/inwardServiceRefundController/refundInwardServiceBill', body, { headers, observe: 'response' }));
  }
}
