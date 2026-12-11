// Typed client of the REST endpoints that replace the JSF backing bean `passwordResetReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PasswordResetReportControllerRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PasswordResetReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/passwordResetReportController/adminCount */
  getAdminCount(): Observable<number> {
    return this.http.get<number>('/api/passwordResetReportController/adminCount');
  }

  /** GET /api/passwordResetReportController/includeRetired */
  getIncludeRetired(): Observable<boolean> {
    return this.http.get<boolean>('/api/passwordResetReportController/includeRetired');
  }

  /** GET /api/passwordResetReportController/nameFilter */
  getNameFilter(): Observable<string> {
    return this.http.get<string>('/api/passwordResetReportController/nameFilter');
  }

  /** POST /api/passwordResetReportController/navigateToPasswordResetReport */
  navigateToPasswordResetReport(): Observable<void> {
    return this.http.post<void>('/api/passwordResetReportController/navigateToPasswordResetReport', null);
  }

  /** GET /api/passwordResetReportController/neverCount */
  getNeverCount(): Observable<number> {
    return this.http.get<number>('/api/passwordResetReportController/neverCount');
  }

  /** GET /api/passwordResetReportController/processedAt */
  getProcessedAt(): Observable<string> {
    return this.http.get<string>('/api/passwordResetReportController/processedAt');
  }

  /** GET /api/passwordResetReportController/processedBy */
  getProcessedBy(): Observable<string> {
    return this.http.get<string>('/api/passwordResetReportController/processedBy');
  }

  /** GET /api/passwordResetReportController/rows */
  getRows(): Observable<PasswordResetReportControllerRowsView[]> {
    return this.http.get<PasswordResetReportControllerRowsView[]>('/api/passwordResetReportController/rows');
  }

  /** GET /api/passwordResetReportController/selfCount */
  getSelfCount(): Observable<number> {
    return this.http.get<number>('/api/passwordResetReportController/selfCount');
  }

  /** GET /api/passwordResetReportController/unknownCount */
  getUnknownCount(): Observable<number> {
    return this.http.get<number>('/api/passwordResetReportController/unknownCount');
  }

  /** GET /api/passwordResetReportController/updatedByFilter */
  getUpdatedByFilter(): Observable<string> {
    return this.http.get<string>('/api/passwordResetReportController/updatedByFilter');
  }
}
