// Typed client of the REST endpoints that replace the JSF backing bean `laboratoryManagementController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientInvestigationStatus, Priority } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LaboratoryManagementControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/laboratoryManagementController/addIssueHistory */
  addIssueHistory(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/addIssueHistory', null);
  }

  /** GET /api/laboratoryManagementController/bhtNo */
  getBhtNo(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/bhtNo');
  }

  /** GET /api/laboratoryManagementController/billNo */
  getBillNo(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/billNo');
  }

  /** GET /api/laboratoryManagementController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/comment');
  }

  /** GET /api/laboratoryManagementController/filteringStatus */
  getFilteringStatus(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/filteringStatus');
  }

  /** GET /api/laboratoryManagementController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/fromDate');
  }

  /** GET /api/laboratoryManagementController/investigationName */
  getInvestigationName(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/investigationName');
  }

  /** POST /api/laboratoryManagementController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/makeNull', null);
  }

  /** POST /api/laboratoryManagementController/navigateToBackDashBoardFromWorkSheet */
  navigateToBackDashBoardFromWorkSheet(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/navigateToBackDashBoardFromWorkSheet', null);
  }

  /** POST /api/laboratoryManagementController/navigateToBackFormPatientReportEditingView */
  navigateToBackFormPatientReportEditingView(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/navigateToBackFormPatientReportEditingView', null);
  }

  /** POST /api/laboratoryManagementController/navigateToInvestigation */
  navigateToInvestigation(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/navigateToInvestigation', null);
  }

  /** POST /api/laboratoryManagementController/navigateToLaboratoryAdministration */
  navigateToLaboratoryAdministration(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/navigateToLaboratoryAdministration', null);
  }

  /** POST /api/laboratoryManagementController/navigateToLaboratoryBills */
  navigateToLaboratoryBills(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/navigateToLaboratoryBills', null);
  }

  /** POST /api/laboratoryManagementController/navigateToLaboratoryManagementDashboard */
  navigateToLaboratoryManagementDashboard(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/navigateToLaboratoryManagementDashboard', null);
  }

  /** POST /api/laboratoryManagementController/navigateToReport */
  navigateToReport(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/navigateToReport', null);
  }

  /** POST /api/laboratoryManagementController/navigateToReportPrint */
  navigateToReportPrint(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/navigateToReportPrint', null);
  }

  /** POST /api/laboratoryManagementController/navigateToSamples */
  navigateToSamples(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/navigateToSamples', null);
  }

  /** POST /api/laboratoryManagementController/navigateToWorkSheet */
  navigateToWorkSheet(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/navigateToWorkSheet', null);
  }

  /** GET /api/laboratoryManagementController/patientInvestigationStatus */
  getPatientInvestigationStatus(): Observable<PatientInvestigationStatus> {
    return this.http.get<PatientInvestigationStatus>('/api/laboratoryManagementController/patientInvestigationStatus');
  }

  /** GET /api/laboratoryManagementController/patientName */
  getPatientName(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/patientName');
  }

  /** GET /api/laboratoryManagementController/printIndividualBarcodes */
  getPrintIndividualBarcodes(): Observable<boolean> {
    return this.http.get<boolean>('/api/laboratoryManagementController/printIndividualBarcodes');
  }

  /** GET /api/laboratoryManagementController/priority */
  getPriority(): Observable<Priority> {
    return this.http.get<Priority>('/api/laboratoryManagementController/priority');
  }

  /** POST /api/laboratoryManagementController/processWorkSheet */
  processWorkSheet(): Observable<void> {
    return this.http.post<void>('/api/laboratoryManagementController/processWorkSheet', null);
  }

  /** GET /api/laboratoryManagementController/sampleCollectionCancelReason */
  getSampleCollectionCancelReason(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/sampleCollectionCancelReason');
  }

  /** GET /api/laboratoryManagementController/sampleId */
  getSampleId(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/sampleId');
  }

  /** GET /api/laboratoryManagementController/sampleRejectionComment */
  getSampleRejectionComment(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/sampleRejectionComment');
  }

  /** GET /api/laboratoryManagementController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/toDate');
  }

  /** GET /api/laboratoryManagementController/type */
  getType(): Observable<string> {
    return this.http.get<string>('/api/laboratoryManagementController/type');
  }
}
