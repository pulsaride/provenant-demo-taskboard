// Typed client of the REST endpoints that replace the JSF backing bean `transferIssueForRequestsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TransferIssueForRequestsControllerRequestedBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TransferIssueForRequestsControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/transferIssueForRequestsController/requestedBill */
  getRequestedBill(): Observable<TransferIssueForRequestsControllerRequestedBillView> {
    return this.http.get<TransferIssueForRequestsControllerRequestedBillView>('/api/transferIssueForRequestsController/requestedBill');
  }
}
