// Typed client of the REST endpoints that replace the JSF backing bean `encounterLaboratoryChartViewController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommandAnswer } from '../ui/dialog-host';
import { EncounterLaboratoryChartViewControllerInvestigationListView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class EncounterLaboratoryChartViewControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/encounterLaboratoryChartViewController/investigationList */
  getInvestigationList(): Observable<EncounterLaboratoryChartViewControllerInvestigationListView[]> {
    return this.http.get<EncounterLaboratoryChartViewControllerInvestigationListView[]>('/api/encounterLaboratoryChartViewController/investigationList');
  }

  /** GET /api/encounterLaboratoryChartViewController/lineModel */
  getLineModel(): Observable<string> {
    return this.http.get<string>('/api/encounterLaboratoryChartViewController/lineModel');
  }

  /** POST /api/encounterLaboratoryChartViewController/navigateToBackInpatientDashboard */
  navigateToBackInpatientDashboard(): Observable<void> {
    return this.http.post<void>('/api/encounterLaboratoryChartViewController/navigateToBackInpatientDashboard', null);
  }

  /** POST /api/encounterLaboratoryChartViewController/processChart */
  processChart(params: { investigationId: number }): Observable<CommandAnswer> {
    return this.http.post<CommandAnswer>('/api/encounterLaboratoryChartViewController/processChart', null, { params: query(params) });
  }
}
