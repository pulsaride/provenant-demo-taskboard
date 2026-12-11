// Typed client of the REST endpoints that replace the JSF backing bean `analyzerInvestigationCountController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AnalyzerInvestigationCountControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AnalyzerInvestigationCountControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/analyzerInvestigationCountController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/analyzerInvestigationCountController/fromDate');
  }

  /** GET /api/analyzerInvestigationCountController/items */
  getItems(): Observable<AnalyzerInvestigationCountControllerItemsView[]> {
    return this.http.get<AnalyzerInvestigationCountControllerItemsView[]>('/api/analyzerInvestigationCountController/items');
  }

  /** GET /api/analyzerInvestigationCountController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/analyzerInvestigationCountController/toDate');
  }

  /** GET /api/analyzerInvestigationCountController/totalCount */
  getTotalCount(): Observable<number> {
    return this.http.get<number>('/api/analyzerInvestigationCountController/totalCount');
  }
}
