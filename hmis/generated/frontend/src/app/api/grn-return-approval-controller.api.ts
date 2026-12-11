// Typed client of the REST endpoints that replace the JSF backing bean `grnReturnApprovalController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GrnReturnApprovalControllerPendingReturnsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class GrnReturnApprovalControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/grnReturnApprovalController/pendingReturns */
  getPendingReturns(): Observable<GrnReturnApprovalControllerPendingReturnsView[]> {
    return this.http.get<GrnReturnApprovalControllerPendingReturnsView[]>('/api/grnReturnApprovalController/pendingReturns');
  }
}
