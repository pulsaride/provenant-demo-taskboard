// Typed client of the REST endpoints that replace the JSF backing bean `agentAndCcPaymentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AgentAndCcPaymentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/agentAndCcPaymentController/amount */
  getAmount(): Observable<number> {
    return this.http.get<number>('/api/agentAndCcPaymentController/amount');
  }

  /** GET /api/agentAndCcPaymentController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/agentAndCcPaymentController/comment');
  }

  /** POST /api/agentAndCcPaymentController/navigateToCcDeposit */
  navigateToCcDeposit(): Observable<void> {
    return this.http.post<void>('/api/agentAndCcPaymentController/navigateToCcDeposit', null);
  }
}
