// Typed client of the REST endpoints that replace the JSF backing bean `transferIssueNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TransferIssueNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/transferIssueNativeSqlController/navigateToIssueRequestNative */
  navigateToIssueRequestNative(): Observable<void> {
    return this.http.post<void>('/api/transferIssueNativeSqlController/navigateToIssueRequestNative', null);
  }

  /** POST /api/transferIssueNativeSqlController/viewByBillId */
  viewByBillId(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/transferIssueNativeSqlController/viewByBillId', null, { params: query(params) });
  }
}
