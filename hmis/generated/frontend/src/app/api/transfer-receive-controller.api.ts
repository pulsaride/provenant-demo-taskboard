// Typed client of the REST endpoints that replace the JSF backing bean `transferReceiveController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TransferReceiveControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/transferReceiveController/finalizeRequest */
  finalizeRequest(): Observable<void> {
    return this.http.post<void>('/api/transferReceiveController/finalizeRequest', null);
  }

  /** POST /api/transferReceiveController/navigateBackToRecieveList */
  navigateBackToRecieveList(): Observable<void> {
    return this.http.post<void>('/api/transferReceiveController/navigateBackToRecieveList', null);
  }

  /** POST /api/transferReceiveController/saveRequest */
  saveRequest(): Observable<void> {
    return this.http.post<void>('/api/transferReceiveController/saveRequest', null);
  }

  /** POST /api/transferReceiveController/settleApprove */
  settleApprove(): Observable<void> {
    return this.http.post<void>('/api/transferReceiveController/settleApprove', null);
  }
}
