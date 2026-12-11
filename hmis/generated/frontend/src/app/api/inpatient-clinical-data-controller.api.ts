// Typed client of the REST endpoints that replace the JSF backing bean `inpatientClinicalDataController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InpatientClinicalDataControllerClinicalAssessmentsView, InpatientClinicalDataControllerEncounterImagesView, InpatientClinicalDataControllerEncounterPrescreptionView, InpatientClinicalDataControllerEncountersView, InpatientClinicalDataControllerSelectedWardMedicineToOmitView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InpatientClinicalDataControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inpatientClinicalDataController/clinicalAssessments */
  getClinicalAssessments(): Observable<InpatientClinicalDataControllerClinicalAssessmentsView[]> {
    return this.http.get<InpatientClinicalDataControllerClinicalAssessmentsView[]>('/api/inpatientClinicalDataController/clinicalAssessments');
  }

  /** GET /api/inpatientClinicalDataController/diagnosisComments */
  getDiagnosisComments(): Observable<string> {
    return this.http.get<string>('/api/inpatientClinicalDataController/diagnosisComments');
  }

  /** GET /api/inpatientClinicalDataController/emailRecipient */
  getEmailRecipient(): Observable<string> {
    return this.http.get<string>('/api/inpatientClinicalDataController/emailRecipient');
  }

  /** GET /api/inpatientClinicalDataController/encounterImages */
  getEncounterImages(): Observable<InpatientClinicalDataControllerEncounterImagesView[]> {
    return this.http.get<InpatientClinicalDataControllerEncounterImagesView[]>('/api/inpatientClinicalDataController/encounterImages');
  }

  /** GET /api/inpatientClinicalDataController/encounterPrescreption */
  getEncounterPrescreption(): Observable<InpatientClinicalDataControllerEncounterPrescreptionView> {
    return this.http.get<InpatientClinicalDataControllerEncounterPrescreptionView>('/api/inpatientClinicalDataController/encounterPrescreption');
  }

  /** GET /api/inpatientClinicalDataController/encounters */
  getEncounters(): Observable<InpatientClinicalDataControllerEncountersView[]> {
    return this.http.get<InpatientClinicalDataControllerEncountersView[]>('/api/inpatientClinicalDataController/encounters');
  }

  /** POST /api/inpatientClinicalDataController/newClinicalAssessment */
  newClinicalAssessment(): Observable<void> {
    return this.http.post<void>('/api/inpatientClinicalDataController/newClinicalAssessment', null);
  }

  /** GET /api/inpatientClinicalDataController/newDose */
  getNewDose(): Observable<number> {
    return this.http.get<number>('/api/inpatientClinicalDataController/newDose');
  }

  /** GET /api/inpatientClinicalDataController/omissionReason */
  getOmissionReason(): Observable<string> {
    return this.http.get<string>('/api/inpatientClinicalDataController/omissionReason');
  }

  /** POST /api/inpatientClinicalDataController/removeEncounterImage */
  removeEncounterImage(): Observable<void> {
    return this.http.post<void>('/api/inpatientClinicalDataController/removeEncounterImage', null);
  }

  /** GET /api/inpatientClinicalDataController/selectedEncounterCreditCompanyId */
  getSelectedEncounterCreditCompanyId(): Observable<number> {
    return this.http.get<number>('/api/inpatientClinicalDataController/selectedEncounterCreditCompanyId');
  }

  /** GET /api/inpatientClinicalDataController/selectedWardMedicineToOmit */
  getSelectedWardMedicineToOmit(): Observable<InpatientClinicalDataControllerSelectedWardMedicineToOmitView> {
    return this.http.get<InpatientClinicalDataControllerSelectedWardMedicineToOmitView>('/api/inpatientClinicalDataController/selectedWardMedicineToOmit');
  }

  /** POST /api/inpatientClinicalDataController/sendDocumentEmail */
  sendDocumentEmail(body: string): Observable<void> {
    return this.http.post<void>('/api/inpatientClinicalDataController/sendDocumentEmail', body);
  }
}
