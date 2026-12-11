// Typed client of the REST endpoints that replace the JSF backing bean `patientEncounterController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientEncounterControllerChannelBillsView, PatientEncounterControllerEncounterImagesView, PatientEncounterControllerEncounterPrescreptionView, PatientEncounterControllerOpdBillsView, PatientEncounterControllerPatientProceduresView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientEncounterControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/patientEncounterController/channelBills */
  getChannelBills(): Observable<PatientEncounterControllerChannelBillsView[]> {
    return this.http.get<PatientEncounterControllerChannelBillsView[]>('/api/patientEncounterController/channelBills');
  }

  /** GET /api/patientEncounterController/chartString */
  getChartString(): Observable<string> {
    return this.http.get<string>('/api/patientEncounterController/chartString');
  }

  /** GET /api/patientEncounterController/diagnosisComments */
  getDiagnosisComments(): Observable<string> {
    return this.http.get<string>('/api/patientEncounterController/diagnosisComments');
  }

  /** GET /api/patientEncounterController/encounterImages */
  getEncounterImages(): Observable<PatientEncounterControllerEncounterImagesView[]> {
    return this.http.get<PatientEncounterControllerEncounterImagesView[]>('/api/patientEncounterController/encounterImages');
  }

  /** GET /api/patientEncounterController/encounterPrescreption */
  getEncounterPrescreption(): Observable<PatientEncounterControllerEncounterPrescreptionView> {
    return this.http.get<PatientEncounterControllerEncounterPrescreptionView>('/api/patientEncounterController/encounterPrescreption');
  }

  /** GET /api/patientEncounterController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/patientEncounterController/fromDate');
  }

  /** POST /api/patientEncounterController/generatePatientJourneyTimeline */
  generatePatientJourneyTimeline(): Observable<void> {
    return this.http.post<void>('/api/patientEncounterController/generatePatientJourneyTimeline', null);
  }

  /** GET /api/patientEncounterController/medicalCertificateFromDate */
  getMedicalCertificateFromDate(): Observable<string> {
    return this.http.get<string>('/api/patientEncounterController/medicalCertificateFromDate');
  }

  /** GET /api/patientEncounterController/medicalCertificateToDate */
  getMedicalCertificateToDate(): Observable<string> {
    return this.http.get<string>('/api/patientEncounterController/medicalCertificateToDate');
  }

  /** POST /api/patientEncounterController/navigateToListInstitutionEncounters */
  navigateToListInstitutionEncounters(): Observable<void> {
    return this.http.post<void>('/api/patientEncounterController/navigateToListInstitutionEncounters', null);
  }

  /** GET /api/patientEncounterController/opdBills */
  getOpdBills(): Observable<PatientEncounterControllerOpdBillsView[]> {
    return this.http.get<PatientEncounterControllerOpdBillsView[]>('/api/patientEncounterController/opdBills');
  }

  /** GET /api/patientEncounterController/patientProcedures */
  getPatientProcedures(): Observable<PatientEncounterControllerPatientProceduresView[]> {
    return this.http.get<PatientEncounterControllerPatientProceduresView[]>('/api/patientEncounterController/patientProcedures');
  }

  /** GET /api/patientEncounterController/pharmacyDepartments */
  getPharmacyDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/patientEncounterController/pharmacyDepartments');
  }

  /** GET /api/patientEncounterController/prescriptionWarningMessage */
  getPrescriptionWarningMessage(): Observable<string> {
    return this.http.get<string>('/api/patientEncounterController/prescriptionWarningMessage');
  }

  /** POST /api/patientEncounterController/removeEncounterImage */
  removeEncounterImage(): Observable<void> {
    return this.http.post<void>('/api/patientEncounterController/removeEncounterImage', null);
  }

  /** GET /api/patientEncounterController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/patientEncounterController/toDate');
  }
}
