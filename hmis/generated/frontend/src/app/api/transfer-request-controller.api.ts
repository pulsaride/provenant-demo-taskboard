// Typed client of the REST endpoints that replace the JSF backing bean `transferRequestController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TransferRequestControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/transferRequestController/approveTransferRequestBill */
  approveTransferRequestBill(body: string): Observable<void> {
    return this.http.post<void>('/api/transferRequestController/approveTransferRequestBill', body);
  }

  /** POST /api/transferRequestController/changeDepartmentType */
  changeDepartmentType(): Observable<void> {
    return this.http.post<void>('/api/transferRequestController/changeDepartmentType', null);
  }

  /** POST /api/transferRequestController/navigateToApproveRequestById */
  navigateToApproveRequestById(): Observable<void> {
    return this.http.post<void>('/api/transferRequestController/navigateToApproveRequestById', null);
  }

  /** POST /api/transferRequestController/navigateToCreateANewTransferRequest */
  navigateToCreateANewTransferRequest(): Observable<void> {
    return this.http.post<void>('/api/transferRequestController/navigateToCreateANewTransferRequest', null);
  }

  /** POST /api/transferRequestController/navigateToEditRequest */
  navigateToEditRequest(): Observable<void> {
    return this.http.post<void>('/api/transferRequestController/navigateToEditRequest', null);
  }

  /** POST /api/transferRequestController/navigateToEditRequestById */
  navigateToEditRequestById(): Observable<void> {
    return this.http.post<void>('/api/transferRequestController/navigateToEditRequestById', null);
  }

  /** POST /api/transferRequestController/navigateToViewApprovedRequestById */
  navigateToViewApprovedRequestById(): Observable<void> {
    return this.http.post<void>('/api/transferRequestController/navigateToViewApprovedRequestById', null);
  }

  /** POST /api/transferRequestController/onCurrentQtyChange */
  onCurrentQtyChange(): Observable<void> {
    return this.http.post<void>('/api/transferRequestController/onCurrentQtyChange', null);
  }

  /** POST /api/transferRequestController/rejectTransferRequestBill */
  rejectTransferRequestBill(body: string): Observable<void> {
    return this.http.post<void>('/api/transferRequestController/rejectTransferRequestBill', body);
  }

  /** GET /api/transferRequestController/rejectionReason */
  getRejectionReason(): Observable<string> {
    return this.http.get<string>('/api/transferRequestController/rejectionReason');
  }
}
