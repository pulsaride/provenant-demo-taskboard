// Typed client of the REST endpoints that replace the JSF backing bean `inwardServiceController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardServiceControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardServiceController/billedAs */
  getBilledAs(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardServiceController/billedAs');
  }

  /** GET /api/inwardServiceController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/inwardServiceController/institutionDepatrments');
  }

  /** GET /api/inwardServiceController/reportedAs */
  getReportedAs(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardServiceController/reportedAs');
  }

  /** GET /api/inwardServiceController/sessionNumberType */
  getSessionNumberType(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/inwardServiceController/sessionNumberType');
  }
}
