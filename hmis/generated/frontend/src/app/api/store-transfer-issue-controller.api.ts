// Typed client of the REST endpoints that replace the JSF backing bean `storeTransferIssueController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreTransferIssueControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeTransferIssueController/navigateToStoreIssueForRequests */
  navigateToStoreIssueForRequests(): Observable<void> {
    return this.http.post<void>('/api/storeTransferIssueController/navigateToStoreIssueForRequests', null);
  }
}
