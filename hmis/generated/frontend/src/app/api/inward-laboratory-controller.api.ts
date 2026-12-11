// Typed client of the REST endpoints that replace the JSF backing bean `inwardLaboratoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardLaboratoryControllerClearFiltersRequest, InwardLaboratoryControllerSearchInwardLabBillsRequest, InwardLaboratoryControllerSearchPatientReportsRequest, InwardLaboratoryControllerSearchPatientSamplesRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardLaboratoryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardLaboratoryController/bhtNumber */
  getBhtNumber(): Observable<string> {
    return this.http.get<string>('/api/inwardLaboratoryController/bhtNumber');
  }

  /** GET /api/inwardLaboratoryController/billNumber */
  getBillNumber(): Observable<string> {
    return this.http.get<string>('/api/inwardLaboratoryController/billNumber');
  }

  /** POST /api/inwardLaboratoryController/clearFilters */
  clearFilters(body: InwardLaboratoryControllerClearFiltersRequest): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/clearFilters', body);
  }

  /** POST /api/inwardLaboratoryController/collectSamples */
  collectSamples(): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/collectSamples', null);
  }

  /** GET /api/inwardLaboratoryController/inwardTypeDepartments */
  getInwardTypeDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/inwardLaboratoryController/inwardTypeDepartments');
  }

  /** POST /api/inwardLaboratoryController/navigateToBackFromPatientReportPrintView */
  navigateToBackFromPatientReportPrintView(): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/navigateToBackFromPatientReportPrintView', null);
  }

  /** POST /api/inwardLaboratoryController/navigateToInwardLaboratoryBills */
  navigateToInwardLaboratoryBills(): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/navigateToInwardLaboratoryBills', null);
  }

  /** POST /api/inwardLaboratoryController/navigateToInwardLaboratoryDashboard */
  navigateToInwardLaboratoryDashboard(): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/navigateToInwardLaboratoryDashboard', null);
  }

  /** POST /api/inwardLaboratoryController/navigateToInwardLaboratoryReports */
  navigateToInwardLaboratoryReports(): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/navigateToInwardLaboratoryReports', null);
  }

  /** POST /api/inwardLaboratoryController/navigateToInwardLaboratorySamples */
  navigateToInwardLaboratorySamples(): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/navigateToInwardLaboratorySamples', null);
  }

  /** POST /api/inwardLaboratoryController/reGenerateSampleForRejectSamples */
  reGenerateSampleForRejectSamples(): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/reGenerateSampleForRejectSamples', null);
  }

  /** POST /api/inwardLaboratoryController/rejectSamples */
  rejectSamples(): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/rejectSamples', null);
  }

  /** POST /api/inwardLaboratoryController/searchInwardLabBills */
  searchInwardLabBills(body: InwardLaboratoryControllerSearchInwardLabBillsRequest): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/searchInwardLabBills', body);
  }

  /** POST /api/inwardLaboratoryController/searchPatientReports */
  searchPatientReports(body: InwardLaboratoryControllerSearchPatientReportsRequest): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/searchPatientReports', body);
  }

  /** POST /api/inwardLaboratoryController/searchPatientSamples */
  searchPatientSamples(body: InwardLaboratoryControllerSearchPatientSamplesRequest): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/searchPatientSamples', body);
  }

  /** POST /api/inwardLaboratoryController/sendSamplesToLab */
  sendSamplesToLab(): Observable<void> {
    return this.http.post<void>('/api/inwardLaboratoryController/sendSamplesToLab', null);
  }
}
