// Typed client of the REST endpoints that replace the JSF backing bean `laboratoryChartViewController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LaboratoryChartViewControllerInvestigationListView, LaboratoryChartViewControllerNavigateToPatientListRequest, LaboratoryChartViewControllerPatientView, LaboratoryChartViewControllerProcessInvestigationsInPatientRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LaboratoryChartViewControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/laboratoryChartViewController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/laboratoryChartViewController/fromDate');
  }

  /** GET /api/laboratoryChartViewController/investigationList */
  getInvestigationList(): Observable<LaboratoryChartViewControllerInvestigationListView[]> {
    return this.http.get<LaboratoryChartViewControllerInvestigationListView[]>('/api/laboratoryChartViewController/investigationList');
  }

  /** GET /api/laboratoryChartViewController/lineModel */
  getLineModel(): Observable<string> {
    return this.http.get<string>('/api/laboratoryChartViewController/lineModel');
  }

  /** POST /api/laboratoryChartViewController/navigateToPatientList */
  navigateToPatientList(body: LaboratoryChartViewControllerNavigateToPatientListRequest): Observable<void> {
    return this.http.post<void>('/api/laboratoryChartViewController/navigateToPatientList', body);
  }

  /** GET /api/laboratoryChartViewController/patient */
  getPatient(): Observable<LaboratoryChartViewControllerPatientView> {
    return this.http.get<LaboratoryChartViewControllerPatientView>('/api/laboratoryChartViewController/patient');
  }

  /** POST /api/laboratoryChartViewController/processInvestigationsInPatient */
  processInvestigationsInPatient(body: LaboratoryChartViewControllerProcessInvestigationsInPatientRequest): Observable<void> {
    return this.http.post<void>('/api/laboratoryChartViewController/processInvestigationsInPatient', body);
  }

  /** GET /api/laboratoryChartViewController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/laboratoryChartViewController/toDate');
  }
}
