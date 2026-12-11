// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyIssueController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyIssueControllerPreBillView, PharmacyIssueControllerRecentToDepartmentsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyIssueControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/pharmacyIssueController/cancelFinalizedDisposalIssue */
  cancelFinalizedDisposalIssue(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyIssueController/cancelFinalizedDisposalIssue', null, { params: query(params) });
  }

  /** POST /api/pharmacyIssueController/cancelPendingDisposalIssue */
  cancelPendingDisposalIssue(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyIssueController/cancelPendingDisposalIssue', null, { params: query(params) });
  }

  /** POST /api/pharmacyIssueController/loadDraftForEdit */
  loadDraftForEdit(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyIssueController/loadDraftForEdit', null, { params: query(params) });
  }

  /** POST /api/pharmacyIssueController/loadFinalizedForApprove */
  loadFinalizedForApprove(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyIssueController/loadFinalizedForApprove', null, { params: query(params) });
  }

  /** GET /api/pharmacyIssueController/preBill */
  getPreBill(): Observable<PharmacyIssueControllerPreBillView> {
    return this.http.get<PharmacyIssueControllerPreBillView>('/api/pharmacyIssueController/preBill');
  }

  /** GET /api/pharmacyIssueController/qty */
  getQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacyIssueController/qty');
  }

  /** GET /api/pharmacyIssueController/recentToDepartments */
  getRecentToDepartments(): Observable<PharmacyIssueControllerRecentToDepartmentsView[]> {
    return this.http.get<PharmacyIssueControllerRecentToDepartmentsView[]>('/api/pharmacyIssueController/recentToDepartments');
  }

  /** POST /api/pharmacyIssueController/resetAll */
  resetAll(): Observable<void> {
    return this.http.post<void>('/api/pharmacyIssueController/resetAll', null);
  }
}
