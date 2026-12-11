// Typed client of the REST endpoints that replace the JSF backing bean `grnReturnWorkflowController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class GrnReturnWorkflowControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/grnReturnWorkflowController/cancelGrnReturnFromList */
  cancelGrnReturnFromList(): Observable<void> {
    return this.http.post<void>('/api/grnReturnWorkflowController/cancelGrnReturnFromList', null);
  }

  /** POST /api/grnReturnWorkflowController/fillAllGrnReturns */
  fillAllGrnReturns(): Observable<void> {
    return this.http.post<void>('/api/grnReturnWorkflowController/fillAllGrnReturns', null);
  }

  /** POST /api/grnReturnWorkflowController/fillApprovedGrnReturns */
  fillApprovedGrnReturns(): Observable<void> {
    return this.http.post<void>('/api/grnReturnWorkflowController/fillApprovedGrnReturns', null);
  }

  /** POST /api/grnReturnWorkflowController/fillGrnReturnsToApprove */
  fillGrnReturnsToApprove(): Observable<void> {
    return this.http.post<void>('/api/grnReturnWorkflowController/fillGrnReturnsToApprove', null);
  }

  /** POST /api/grnReturnWorkflowController/fillGrnReturnsToFinalize */
  fillGrnReturnsToFinalize(): Observable<void> {
    return this.http.post<void>('/api/grnReturnWorkflowController/fillGrnReturnsToFinalize', null);
  }

  /** POST /api/grnReturnWorkflowController/navigateToCreateGrnReturnFromGrn */
  navigateToCreateGrnReturnFromGrn(): Observable<void> {
    return this.http.post<void>('/api/grnReturnWorkflowController/navigateToCreateGrnReturnFromGrn', null);
  }

  /** POST /api/grnReturnWorkflowController/navigateToGrnReturnApproval */
  navigateToGrnReturnApproval(): Observable<void> {
    return this.http.post<void>('/api/grnReturnWorkflowController/navigateToGrnReturnApproval', null);
  }

  /** POST /api/grnReturnWorkflowController/navigateToUpdateGrnReturn */
  navigateToUpdateGrnReturn(): Observable<void> {
    return this.http.post<void>('/api/grnReturnWorkflowController/navigateToUpdateGrnReturn', null);
  }
}
