// Typed client of the REST endpoints that replace the JSF backing bean `cashInController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CashInControllerCalTotalRequest, CashInControllerMakeNullRequest, CashInControllerSettleRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CashInControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/cashInController/calTotal */
  calTotal(body: CashInControllerCalTotalRequest): Observable<void> {
    return this.http.post<void>('/api/cashInController/calTotal', body);
  }

  /** POST /api/cashInController/makeNull */
  makeNull(body: CashInControllerMakeNullRequest): Observable<void> {
    return this.http.post<void>('/api/cashInController/makeNull', body);
  }

  /** POST /api/cashInController/settle */
  settle(body: CashInControllerSettleRequest): Observable<void> {
    return this.http.post<void>('/api/cashInController/settle', body);
  }
}
