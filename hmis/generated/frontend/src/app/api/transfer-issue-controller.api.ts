// Typed client of the REST endpoints that replace the JSF backing bean `transferIssueController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TransferIssueControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/transferIssueController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/transferIssueController/makeNull', null);
  }

  /** POST /api/transferIssueController/navigateToDirectPharmacyIssue */
  navigateToDirectPharmacyIssue(): Observable<void> {
    return this.http.post<void>('/api/transferIssueController/navigateToDirectPharmacyIssue', null);
  }

  /** POST /api/transferIssueController/navigateToListPharmacyIssueRequests */
  navigateToListPharmacyIssueRequests(): Observable<void> {
    return this.http.post<void>('/api/transferIssueController/navigateToListPharmacyIssueRequests', null);
  }

  /** POST /api/transferIssueController/navigateToPharmacyIssueFromGrn */
  navigateToPharmacyIssueFromGrn(): Observable<void> {
    return this.http.post<void>('/api/transferIssueController/navigateToPharmacyIssueFromGrn', null);
  }
}
