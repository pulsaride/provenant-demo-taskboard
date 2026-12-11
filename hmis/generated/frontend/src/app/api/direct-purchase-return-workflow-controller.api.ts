// Typed client of the REST endpoints that replace the JSF backing bean `directPurchaseReturnWorkflowController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DirectPurchaseReturnWorkflowControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/directPurchaseReturnWorkflowController/fillAllFinalizedDirectPurchaseReturns */
  fillAllFinalizedDirectPurchaseReturns(): Observable<void> {
    return this.http.post<void>('/api/directPurchaseReturnWorkflowController/fillAllFinalizedDirectPurchaseReturns', null);
  }

  /** POST /api/directPurchaseReturnWorkflowController/fillApprovedDirectPurchaseReturns */
  fillApprovedDirectPurchaseReturns(): Observable<void> {
    return this.http.post<void>('/api/directPurchaseReturnWorkflowController/fillApprovedDirectPurchaseReturns', null);
  }

  /** POST /api/directPurchaseReturnWorkflowController/fillDirectPurchaseReturnsToApprove */
  fillDirectPurchaseReturnsToApprove(): Observable<void> {
    return this.http.post<void>('/api/directPurchaseReturnWorkflowController/fillDirectPurchaseReturnsToApprove', null);
  }

  /** POST /api/directPurchaseReturnWorkflowController/fillDirectPurchaseReturnsToFinalize */
  fillDirectPurchaseReturnsToFinalize(): Observable<void> {
    return this.http.post<void>('/api/directPurchaseReturnWorkflowController/fillDirectPurchaseReturnsToFinalize', null);
  }

  /** POST /api/directPurchaseReturnWorkflowController/makeListNull */
  makeListNull(): Observable<void> {
    return this.http.post<void>('/api/directPurchaseReturnWorkflowController/makeListNull', null);
  }

  /** POST /api/directPurchaseReturnWorkflowController/navigateToCreateDirectPurchaseReturnFromPurchase */
  navigateToCreateDirectPurchaseReturnFromPurchase(): Observable<void> {
    return this.http.post<void>('/api/directPurchaseReturnWorkflowController/navigateToCreateDirectPurchaseReturnFromPurchase', null);
  }

  /** POST /api/directPurchaseReturnWorkflowController/navigateToDirectPurchaseReturnApproval */
  navigateToDirectPurchaseReturnApproval(): Observable<void> {
    return this.http.post<void>('/api/directPurchaseReturnWorkflowController/navigateToDirectPurchaseReturnApproval', null);
  }

  /** POST /api/directPurchaseReturnWorkflowController/navigateToUpdateDirectPurchaseReturn */
  navigateToUpdateDirectPurchaseReturn(): Observable<void> {
    return this.http.post<void>('/api/directPurchaseReturnWorkflowController/navigateToUpdateDirectPurchaseReturn', null);
  }
}
