// Typed client of the REST endpoints that replace the JSF backing bean `wardPharmacyBhtIssueReceiveController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WardPharmacyBhtIssueReceiveControllerNavigateToPendingListRequest, WardPharmacyBhtIssueReceiveControllerNavigateToReceiveRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class WardPharmacyBhtIssueReceiveControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/wardPharmacyBhtIssueReceiveController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/wardPharmacyBhtIssueReceiveController/fromDate');
  }

  /** POST /api/wardPharmacyBhtIssueReceiveController/navigateBackToPendingList */
  navigateBackToPendingList(): Observable<void> {
    return this.http.post<void>('/api/wardPharmacyBhtIssueReceiveController/navigateBackToPendingList', null);
  }

  /** POST /api/wardPharmacyBhtIssueReceiveController/navigateToPendingList */
  navigateToPendingList(body: WardPharmacyBhtIssueReceiveControllerNavigateToPendingListRequest): Observable<void> {
    return this.http.post<void>('/api/wardPharmacyBhtIssueReceiveController/navigateToPendingList', body);
  }

  /** POST /api/wardPharmacyBhtIssueReceiveController/navigateToReceive */
  navigateToReceive(body: WardPharmacyBhtIssueReceiveControllerNavigateToReceiveRequest): Observable<void> {
    return this.http.post<void>('/api/wardPharmacyBhtIssueReceiveController/navigateToReceive', body);
  }

  /** POST /api/wardPharmacyBhtIssueReceiveController/openPendingList */
  openPendingList(): Observable<void> {
    return this.http.post<void>('/api/wardPharmacyBhtIssueReceiveController/openPendingList', null);
  }

  /** POST /api/wardPharmacyBhtIssueReceiveController/settle */
  settle(): Observable<void> {
    return this.http.post<void>('/api/wardPharmacyBhtIssueReceiveController/settle', null);
  }

  /** GET /api/wardPharmacyBhtIssueReceiveController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/wardPharmacyBhtIssueReceiveController/toDate');
  }
}
