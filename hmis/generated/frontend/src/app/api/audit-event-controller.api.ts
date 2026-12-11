// Typed client of the REST endpoints that replace the JSF backing bean `auditEventController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AuditEventControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/auditEventController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/auditEventController/fromDate');
  }

  /** POST /api/auditEventController/navigateToAuditEventList */
  navigateToAuditEventList(): Observable<void> {
    return this.http.post<void>('/api/auditEventController/navigateToAuditEventList', null);
  }

  /** GET /api/auditEventController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/auditEventController/toDate');
  }
}
