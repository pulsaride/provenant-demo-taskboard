// Typed client of the REST endpoints that replace the JSF backing bean `directIssueReturnRequestController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DirectIssueReturnRequestControllerSelectedIssueBillView, DirectIssueReturnRequestControllerSelectedRequestItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DirectIssueReturnRequestControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/directIssueReturnRequestController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/directIssueReturnRequestController/comment');
  }

  /** POST /api/directIssueReturnRequestController/navigateToPendingRequests */
  navigateToPendingRequests(): Observable<void> {
    return this.http.post<void>('/api/directIssueReturnRequestController/navigateToPendingRequests', null);
  }

  /** POST /api/directIssueReturnRequestController/navigateToRequestAllPatients */
  navigateToRequestAllPatients(): Observable<void> {
    return this.http.post<void>('/api/directIssueReturnRequestController/navigateToRequestAllPatients', null);
  }

  /** POST /api/directIssueReturnRequestController/reject */
  reject(body: string): Observable<void> {
    return this.http.post<void>('/api/directIssueReturnRequestController/reject', body);
  }

  /** GET /api/directIssueReturnRequestController/rejectComment */
  getRejectComment(): Observable<string> {
    return this.http.get<string>('/api/directIssueReturnRequestController/rejectComment');
  }

  /** GET /api/directIssueReturnRequestController/selectedIssueBill */
  getSelectedIssueBill(): Observable<DirectIssueReturnRequestControllerSelectedIssueBillView> {
    return this.http.get<DirectIssueReturnRequestControllerSelectedIssueBillView>('/api/directIssueReturnRequestController/selectedIssueBill');
  }

  /** GET /api/directIssueReturnRequestController/selectedRequestItems */
  getSelectedRequestItems(): Observable<DirectIssueReturnRequestControllerSelectedRequestItemsView[]> {
    return this.http.get<DirectIssueReturnRequestControllerSelectedRequestItemsView[]>('/api/directIssueReturnRequestController/selectedRequestItems');
  }
}
