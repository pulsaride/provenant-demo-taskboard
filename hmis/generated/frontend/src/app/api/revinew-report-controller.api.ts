// Typed client of the REST endpoints that replace the JSF backing bean `revinewReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RevinewReportControllerCreateCashierTableByDepartmentRequest, RevinewReportControllerWebUserView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RevinewReportControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/revinewReportController/createCashierTableByDepartment */
  createCashierTableByDepartment(body: RevinewReportControllerCreateCashierTableByDepartmentRequest): Observable<void> {
    return this.http.post<void>('/api/revinewReportController/createCashierTableByDepartment', body);
  }

  /** GET /api/revinewReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/revinewReportController/fromDate');
  }

  /** GET /api/revinewReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/revinewReportController/toDate');
  }

  /** GET /api/revinewReportController/webUser */
  getWebUser(): Observable<RevinewReportControllerWebUserView> {
    return this.http.get<RevinewReportControllerWebUserView>('/api/revinewReportController/webUser');
  }
}
