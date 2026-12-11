// Typed client of the REST endpoints that replace the JSF backing bean `nonCashSettlementApprovalController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RequestStatus } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class NonCashSettlementApprovalControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** POST /api/nonCashSettlementApprovalController/approve */
  approve(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/nonCashSettlementApprovalController/approve', null, { headers, observe: 'response' }));
  }

  /** GET /api/nonCashSettlementApprovalController/fromDate */
  getFromDate(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/nonCashSettlementApprovalController/fromDate', { headers, observe: 'response' }));
  }

  /** POST /api/nonCashSettlementApprovalController/navigateToApprovals */
  navigateToApprovals(): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/nonCashSettlementApprovalController/navigateToApprovals', null, { headers, observe: 'response' }));
  }

  /** GET /api/nonCashSettlementApprovalController/rejectReason */
  getRejectReason(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/nonCashSettlementApprovalController/rejectReason', { headers, observe: 'response' }));
  }

  /** GET /api/nonCashSettlementApprovalController/selectedTotal */
  getSelectedTotal(): Observable<number> {
    return this.conversation.callView((headers) => this.http.get<number>('/api/nonCashSettlementApprovalController/selectedTotal', { headers, observe: 'response' }));
  }

  /** GET /api/nonCashSettlementApprovalController/status */
  getStatus(): Observable<RequestStatus> {
    return this.conversation.callView((headers) => this.http.get<RequestStatus>('/api/nonCashSettlementApprovalController/status', { headers, observe: 'response' }));
  }

  /** GET /api/nonCashSettlementApprovalController/statuses */
  getStatuses(): Observable<Record<string, string>[]> {
    return this.conversation.callView((headers) => this.http.get<Record<string, string>[]>('/api/nonCashSettlementApprovalController/statuses', { headers, observe: 'response' }));
  }

  /** GET /api/nonCashSettlementApprovalController/toDate */
  getToDate(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/nonCashSettlementApprovalController/toDate', { headers, observe: 'response' }));
  }
}
