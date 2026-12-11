// Typed client of the REST endpoints that replace the JSF backing bean `investigationWiseReport`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InvestigationWiseReportReportDataView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InvestigationWiseReportApi {
  private readonly http = inject(HttpClient);

  /** GET /api/investigationWiseReport/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/investigationWiseReport/fromDate');
  }

  /** GET /api/investigationWiseReport/gender */
  getGender(): Observable<string> {
    return this.http.get<string>('/api/investigationWiseReport/gender');
  }

  /** GET /api/investigationWiseReport/reportData */
  getReportData(): Observable<InvestigationWiseReportReportDataView[]> {
    return this.http.get<InvestigationWiseReportReportDataView[]>('/api/investigationWiseReport/reportData');
  }

  /** GET /api/investigationWiseReport/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/investigationWiseReport/toDate');
  }

  /** GET /api/investigationWiseReport/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/investigationWiseReport/visitType');
  }
}
