// Typed client of the REST endpoints that replace the JSF backing bean `inwardPharmacyEncounterReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView, InwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView, InwardPharmacyEncounterReportControllerDirectIssueItemSummaryView, InwardPharmacyEncounterReportControllerFilterWardPharmacyRequestsRequest, InwardPharmacyEncounterReportControllerNavigateToNursingDashboardRequest, InwardPharmacyEncounterReportControllerReturnBillsToPatientEncounterView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardPharmacyEncounterReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounter */
  getDirectIssueBillsToPatientEncounter(): Observable<InwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView[]> {
    return this.http.get<InwardPharmacyEncounterReportControllerDirectIssueBillsToPatientEncounterView[]>('/api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounter');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterDiscount */
  getDirectIssueBillsToPatientEncounterDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterDiscount');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterMargin */
  getDirectIssueBillsToPatientEncounterMargin(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterMargin');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterNetTotal */
  getDirectIssueBillsToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterNetTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterTotal */
  getDirectIssueBillsToPatientEncounterTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueBillsToPatientEncounterTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueDepartmentSummary */
  getDirectIssueDepartmentSummary(): Observable<InwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView[]> {
    return this.http.get<InwardPharmacyEncounterReportControllerDirectIssueDepartmentSummaryView[]>('/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummary');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryDiscount */
  getDirectIssueDepartmentSummaryDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryDiscount');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryMargin */
  getDirectIssueDepartmentSummaryMargin(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryMargin');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryNetTotal */
  getDirectIssueDepartmentSummaryNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryNetTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryQtyTotal */
  getDirectIssueDepartmentSummaryQtyTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryQtyTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryTotal */
  getDirectIssueDepartmentSummaryTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueDepartmentSummaryTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueItemSummary */
  getDirectIssueItemSummary(): Observable<InwardPharmacyEncounterReportControllerDirectIssueItemSummaryView[]> {
    return this.http.get<InwardPharmacyEncounterReportControllerDirectIssueItemSummaryView[]>('/api/inwardPharmacyEncounterReportController/directIssueItemSummary');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueItemSummaryDiscount */
  getDirectIssueItemSummaryDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueItemSummaryDiscount');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueItemSummaryMargin */
  getDirectIssueItemSummaryMargin(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueItemSummaryMargin');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueItemSummaryNetTotal */
  getDirectIssueItemSummaryNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueItemSummaryNetTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueItemSummaryQtyTotal */
  getDirectIssueItemSummaryQtyTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueItemSummaryQtyTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/directIssueItemSummaryTotal */
  getDirectIssueItemSummaryTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/directIssueItemSummaryTotal');
  }

  /** POST /api/inwardPharmacyEncounterReportController/filterWardPharmacyRequests */
  filterWardPharmacyRequests(body: InwardPharmacyEncounterReportControllerFilterWardPharmacyRequestsRequest): Observable<void> {
    return this.http.post<void>('/api/inwardPharmacyEncounterReportController/filterWardPharmacyRequests', body);
  }

  /** POST /api/inwardPharmacyEncounterReportController/navigateToAdmissionProfile */
  navigateToAdmissionProfile(): Observable<void> {
    return this.http.post<void>('/api/inwardPharmacyEncounterReportController/navigateToAdmissionProfile', null);
  }

  /** POST /api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyDirectIssuesList */
  navigateToInpatientPharmacyDirectIssuesList(): Observable<void> {
    return this.http.post<void>('/api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyDirectIssuesList', null);
  }

  /** POST /api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyRequestDraftsList */
  navigateToInpatientPharmacyRequestDraftsList(): Observable<void> {
    return this.http.post<void>('/api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyRequestDraftsList', null);
  }

  /** POST /api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyRequestsList */
  navigateToInpatientPharmacyRequestsList(): Observable<void> {
    return this.http.post<void>('/api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyRequestsList', null);
  }

  /** POST /api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyReturnsList */
  navigateToInpatientPharmacyReturnsList(): Observable<void> {
    return this.http.post<void>('/api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyReturnsList', null);
  }

  /** POST /api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyUnacceptedIssuesList */
  navigateToInpatientPharmacyUnacceptedIssuesList(): Observable<void> {
    return this.http.post<void>('/api/inwardPharmacyEncounterReportController/navigateToInpatientPharmacyUnacceptedIssuesList', null);
  }

  /** POST /api/inwardPharmacyEncounterReportController/navigateToNursingDashboard */
  navigateToNursingDashboard(body: InwardPharmacyEncounterReportControllerNavigateToNursingDashboardRequest): Observable<void> {
    return this.http.post<void>('/api/inwardPharmacyEncounterReportController/navigateToNursingDashboard', body);
  }

  /** POST /api/inwardPharmacyEncounterReportController/navigateToWardPharmacyRequestsList */
  navigateToWardPharmacyRequestsList(): Observable<void> {
    return this.http.post<void>('/api/inwardPharmacyEncounterReportController/navigateToWardPharmacyRequestsList', null);
  }

  /** GET /api/inwardPharmacyEncounterReportController/pharmacyRequestBillsToPatientEncounterNetTotal */
  getPharmacyRequestBillsToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/pharmacyRequestBillsToPatientEncounterNetTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/pharmacyRequestBillsToWardNetTotal */
  getPharmacyRequestBillsToWardNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/pharmacyRequestBillsToWardNetTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/pharmacyRequestDraftBillsToPatientEncounterNetTotal */
  getPharmacyRequestDraftBillsToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/pharmacyRequestDraftBillsToPatientEncounterNetTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/returnBillsToPatientEncounter */
  getReturnBillsToPatientEncounter(): Observable<InwardPharmacyEncounterReportControllerReturnBillsToPatientEncounterView[]> {
    return this.http.get<InwardPharmacyEncounterReportControllerReturnBillsToPatientEncounterView[]>('/api/inwardPharmacyEncounterReportController/returnBillsToPatientEncounter');
  }

  /** GET /api/inwardPharmacyEncounterReportController/returnBillsToPatientEncounterNetTotal */
  getReturnBillsToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/returnBillsToPatientEncounterNetTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/unacceptedIssueBillsToPatientEncounterNetTotal */
  getUnacceptedIssueBillsToPatientEncounterNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardPharmacyEncounterReportController/unacceptedIssueBillsToPatientEncounterNetTotal');
  }

  /** GET /api/inwardPharmacyEncounterReportController/wardPharmacyRequestFromDate */
  getWardPharmacyRequestFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardPharmacyEncounterReportController/wardPharmacyRequestFromDate');
  }

  /** GET /api/inwardPharmacyEncounterReportController/wardPharmacyRequestPatientFilter */
  getWardPharmacyRequestPatientFilter(): Observable<string> {
    return this.http.get<string>('/api/inwardPharmacyEncounterReportController/wardPharmacyRequestPatientFilter');
  }

  /** GET /api/inwardPharmacyEncounterReportController/wardPharmacyRequestStatusFilter */
  getWardPharmacyRequestStatusFilter(): Observable<string> {
    return this.http.get<string>('/api/inwardPharmacyEncounterReportController/wardPharmacyRequestStatusFilter');
  }

  /** GET /api/inwardPharmacyEncounterReportController/wardPharmacyRequestToDate */
  getWardPharmacyRequestToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardPharmacyEncounterReportController/wardPharmacyRequestToDate');
  }
}
