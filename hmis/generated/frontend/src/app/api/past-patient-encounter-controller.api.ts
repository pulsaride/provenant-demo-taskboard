// Typed client of the REST endpoints that replace the JSF backing bean `pastPatientEncounterController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PastPatientEncounterControllerCurrentView, PastPatientEncounterControllerEncounterDiagnosesView, PastPatientEncounterControllerEncounterImagesView, PastPatientEncounterControllerEncounterInvestigationsView, PastPatientEncounterControllerEncounterMedicinesView, PastPatientEncounterControllerEncounterPlanOfActionsView, PastPatientEncounterControllerEncounterProceduresView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PastPatientEncounterControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pastPatientEncounterController/current */
  getCurrent(): Observable<PastPatientEncounterControllerCurrentView> {
    return this.http.get<PastPatientEncounterControllerCurrentView>('/api/pastPatientEncounterController/current');
  }

  /** GET /api/pastPatientEncounterController/encounterDiagnoses */
  getEncounterDiagnoses(): Observable<PastPatientEncounterControllerEncounterDiagnosesView[]> {
    return this.http.get<PastPatientEncounterControllerEncounterDiagnosesView[]>('/api/pastPatientEncounterController/encounterDiagnoses');
  }

  /** GET /api/pastPatientEncounterController/encounterImages */
  getEncounterImages(): Observable<PastPatientEncounterControllerEncounterImagesView[]> {
    return this.http.get<PastPatientEncounterControllerEncounterImagesView[]>('/api/pastPatientEncounterController/encounterImages');
  }

  /** GET /api/pastPatientEncounterController/encounterInvestigations */
  getEncounterInvestigations(): Observable<PastPatientEncounterControllerEncounterInvestigationsView[]> {
    return this.http.get<PastPatientEncounterControllerEncounterInvestigationsView[]>('/api/pastPatientEncounterController/encounterInvestigations');
  }

  /** GET /api/pastPatientEncounterController/encounterMedicines */
  getEncounterMedicines(): Observable<PastPatientEncounterControllerEncounterMedicinesView[]> {
    return this.http.get<PastPatientEncounterControllerEncounterMedicinesView[]>('/api/pastPatientEncounterController/encounterMedicines');
  }

  /** GET /api/pastPatientEncounterController/encounterPlanOfActions */
  getEncounterPlanOfActions(): Observable<PastPatientEncounterControllerEncounterPlanOfActionsView[]> {
    return this.http.get<PastPatientEncounterControllerEncounterPlanOfActionsView[]>('/api/pastPatientEncounterController/encounterPlanOfActions');
  }

  /** GET /api/pastPatientEncounterController/encounterProcedures */
  getEncounterProcedures(): Observable<PastPatientEncounterControllerEncounterProceduresView[]> {
    return this.http.get<PastPatientEncounterControllerEncounterProceduresView[]>('/api/pastPatientEncounterController/encounterProcedures');
  }

  /** POST /api/pastPatientEncounterController/navigateToViewPastEncounter */
  navigateToViewPastEncounter(): Observable<void> {
    return this.http.post<void>('/api/pastPatientEncounterController/navigateToViewPastEncounter', null);
  }

  /** POST /api/pastPatientEncounterController/removeEncounterImage */
  removeEncounterImage(): Observable<void> {
    return this.http.post<void>('/api/pastPatientEncounterController/removeEncounterImage', null);
  }
}
