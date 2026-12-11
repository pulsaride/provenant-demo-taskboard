// Typed client of the REST endpoints that replace the JSF backing bean `agentPaymentReceiveSearchController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AgentPaymentReceiveSearchControllerCancelAgencyDepositBillRequest, AgentPaymentReceiveSearchControllerCancelCollectingCentreDepositBillRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AgentPaymentReceiveSearchControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/agentPaymentReceiveSearchController/cancelAgencyDepositBill */
  cancelAgencyDepositBill(body: AgentPaymentReceiveSearchControllerCancelAgencyDepositBillRequest): Observable<void> {
    return this.http.post<void>('/api/agentPaymentReceiveSearchController/cancelAgencyDepositBill', body);
  }

  /** POST /api/agentPaymentReceiveSearchController/cancelCollectingCentreDepositBill */
  cancelCollectingCentreDepositBill(body: AgentPaymentReceiveSearchControllerCancelCollectingCentreDepositBillRequest): Observable<void> {
    return this.http.post<void>('/api/agentPaymentReceiveSearchController/cancelCollectingCentreDepositBill', body);
  }

  /** GET /api/agentPaymentReceiveSearchController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/agentPaymentReceiveSearchController/comment');
  }

  /** POST /api/agentPaymentReceiveSearchController/navigateToCancelAgentBillView */
  navigateToCancelAgentBillView(): Observable<void> {
    return this.http.post<void>('/api/agentPaymentReceiveSearchController/navigateToCancelAgentBillView', null);
  }

  /** GET /api/agentPaymentReceiveSearchController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/agentPaymentReceiveSearchController/paymentMethod');
  }
}
