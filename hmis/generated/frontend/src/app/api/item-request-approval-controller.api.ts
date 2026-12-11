// Typed client of the REST endpoints that replace the JSF backing bean `itemRequestApprovalController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ItemRequestApprovalControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/itemRequestApprovalController/navigateToPendingRequests */
  navigateToPendingRequests(): Observable<void> {
    return this.http.post<void>('/api/itemRequestApprovalController/navigateToPendingRequests', null);
  }

  /** GET /api/itemRequestApprovalController/rejectionReason */
  getRejectionReason(): Observable<string> {
    return this.http.get<string>('/api/itemRequestApprovalController/rejectionReason');
  }
}
