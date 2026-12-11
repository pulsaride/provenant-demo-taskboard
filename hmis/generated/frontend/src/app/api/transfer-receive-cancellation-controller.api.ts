// Typed client of the REST endpoints that replace the JSF backing bean `transferReceiveCancellationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TransferReceiveCancellationControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/transferReceiveCancellationController/cancellationReason */
  getCancellationReason(): Observable<string> {
    return this.http.get<string>('/api/transferReceiveCancellationController/cancellationReason');
  }

  /** POST /api/transferReceiveCancellationController/confirmCancellation */
  confirmCancellation(body: string): Observable<void> {
    return this.http.post<void>('/api/transferReceiveCancellationController/confirmCancellation', body);
  }

  /** POST /api/transferReceiveCancellationController/makeNull */
  makeNull(body: string): Observable<void> {
    return this.http.post<void>('/api/transferReceiveCancellationController/makeNull', body);
  }

  /** POST /api/transferReceiveCancellationController/navigateToCancellationPreviewById */
  navigateToCancellationPreviewById(): Observable<void> {
    return this.http.post<void>('/api/transferReceiveCancellationController/navigateToCancellationPreviewById', null);
  }
}
