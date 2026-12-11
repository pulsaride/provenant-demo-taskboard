// Typed client of the REST endpoints that replace the JSF backing bean `patientHistoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientHistoryControllerInvestigationsView, PatientHistoryControllerServiceView, PatientHistoryControllerTimedItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientHistoryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientHistoryController/investigations */
  getInvestigations(): Observable<PatientHistoryControllerInvestigationsView[]> {
    return this.http.get<PatientHistoryControllerInvestigationsView[]>('/api/patientHistoryController/investigations');
  }

  /** GET /api/patientHistoryController/service */
  getService(): Observable<PatientHistoryControllerServiceView[]> {
    return this.http.get<PatientHistoryControllerServiceView[]>('/api/patientHistoryController/service');
  }

  /** GET /api/patientHistoryController/timedItems */
  getTimedItems(): Observable<PatientHistoryControllerTimedItemsView[]> {
    return this.http.get<PatientHistoryControllerTimedItemsView[]>('/api/patientHistoryController/timedItems');
  }
}
