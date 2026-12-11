// Typed client of the REST endpoints that replace the JSF backing bean `transferIssueCancellationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TransferIssueCancellationControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/transferIssueCancellationController/cancellationReason */
  getCancellationReason(): Observable<string> {
    return this.http.get<string>('/api/transferIssueCancellationController/cancellationReason');
  }

  /** POST /api/transferIssueCancellationController/confirmCancellation */
  confirmCancellation(body: string): Observable<void> {
    return this.http.post<void>('/api/transferIssueCancellationController/confirmCancellation', body);
  }

  /** POST /api/transferIssueCancellationController/makeNull */
  makeNull(body: string): Observable<void> {
    return this.http.post<void>('/api/transferIssueCancellationController/makeNull', body);
  }

  /** POST /api/transferIssueCancellationController/navigateToCancellationPreviewById */
  navigateToCancellationPreviewById(): Observable<void> {
    return this.http.post<void>('/api/transferIssueCancellationController/navigateToCancellationPreviewById', null);
  }
}
