// Typed client of the REST endpoints that replace the JSF backing bean `disposalReturnWorkflowController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DisposalReturnWorkflowControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/disposalReturnWorkflowController/fillDisposalReturnsToApprove */
  fillDisposalReturnsToApprove(): Observable<void> {
    return this.http.post<void>('/api/disposalReturnWorkflowController/fillDisposalReturnsToApprove', null);
  }

  /** POST /api/disposalReturnWorkflowController/fillDisposalReturnsToFinalize */
  fillDisposalReturnsToFinalize(): Observable<void> {
    return this.http.post<void>('/api/disposalReturnWorkflowController/fillDisposalReturnsToFinalize', null);
  }

  /** GET /api/disposalReturnWorkflowController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/disposalReturnWorkflowController/fromDate');
  }

  /** POST /api/disposalReturnWorkflowController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/disposalReturnWorkflowController/makeNull', null);
  }

  /** POST /api/disposalReturnWorkflowController/navigateToApproveDisposalReturn */
  navigateToApproveDisposalReturn(): Observable<void> {
    return this.http.post<void>('/api/disposalReturnWorkflowController/navigateToApproveDisposalReturn', null);
  }

  /** POST /api/disposalReturnWorkflowController/navigateToCompletedDisposalReturns */
  navigateToCompletedDisposalReturns(): Observable<void> {
    return this.http.post<void>('/api/disposalReturnWorkflowController/navigateToCompletedDisposalReturns', null);
  }

  /** POST /api/disposalReturnWorkflowController/navigateToCreateDisposalReturn */
  navigateToCreateDisposalReturn(): Observable<void> {
    return this.http.post<void>('/api/disposalReturnWorkflowController/navigateToCreateDisposalReturn', null);
  }

  /** POST /api/disposalReturnWorkflowController/navigateToFinalizeDisposalReturn */
  navigateToFinalizeDisposalReturn(): Observable<void> {
    return this.http.post<void>('/api/disposalReturnWorkflowController/navigateToFinalizeDisposalReturn', null);
  }

  /** GET /api/disposalReturnWorkflowController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/disposalReturnWorkflowController/toDate');
  }
}
