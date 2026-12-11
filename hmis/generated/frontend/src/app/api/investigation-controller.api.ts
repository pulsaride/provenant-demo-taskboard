// Typed client of the REST endpoints that replace the JSF backing bean `investigationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InvestigationControllerDownloadAsExcelForEmrRequest, InvestigationControllerInvestigationDtosView, InvestigationControllerInvestigationListDtosView, InvestigationControllerIxWithoutSamplesView, InvestigationControllerMakeSymanticTypeForAllIxRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InvestigationControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/investigationController/billedAs */
  getBilledAs(): Observable<boolean> {
    return this.http.get<boolean>('/api/investigationController/billedAs');
  }

  /** POST /api/investigationController/catToIxCat */
  catToIxCat(): Observable<void> {
    return this.http.post<void>('/api/investigationController/catToIxCat', null);
  }

  /** POST /api/investigationController/changeIxInstitutionAccordingToDept */
  changeIxInstitutionAccordingToDept(): Observable<void> {
    return this.http.post<void>('/api/investigationController/changeIxInstitutionAccordingToDept', null);
  }

  /** POST /api/investigationController/changeIxReportedAsToMasterItem */
  changeIxReportedAsToMasterItem(): Observable<void> {
    return this.http.post<void>('/api/investigationController/changeIxReportedAsToMasterItem', null);
  }

  /** POST /api/investigationController/convertSelectedInvestigationsToServices */
  convertSelectedInvestigationsToServices(): Observable<void> {
    return this.http.post<void>('/api/investigationController/convertSelectedInvestigationsToServices', null);
  }

  /** POST /api/investigationController/createInvestigationWithFees */
  createInvestigationWithFees(): Observable<void> {
    return this.http.post<void>('/api/investigationController/createInvestigationWithFees', null);
  }

  /** POST /api/investigationController/deleteInvestigationById */
  deleteInvestigationById(params: { id: number }): Observable<void> {
    return this.http.post<void>('/api/investigationController/deleteInvestigationById', null, { params: query(params) });
  }

  /** POST /api/investigationController/deleteSelectedItems */
  deleteSelectedItems(): Observable<void> {
    return this.http.post<void>('/api/investigationController/deleteSelectedItems', null);
  }

  /** POST /api/investigationController/downloadAsExcelForEmr */
  downloadAsExcelForEmr(body: InvestigationControllerDownloadAsExcelForEmrRequest): Observable<void> {
    return this.http.post<void>('/api/investigationController/downloadAsExcelForEmr', body);
  }

  /** GET /api/investigationController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/investigationController/institutionDepatrments');
  }

  /** GET /api/investigationController/investigationDtos */
  getInvestigationDtos(): Observable<InvestigationControllerInvestigationDtosView[]> {
    return this.http.get<InvestigationControllerInvestigationDtosView[]>('/api/investigationController/investigationDtos');
  }

  /** GET /api/investigationController/investigationListDtos */
  getInvestigationListDtos(): Observable<InvestigationControllerInvestigationListDtosView[]> {
    return this.http.get<InvestigationControllerInvestigationListDtosView[]>('/api/investigationController/investigationListDtos');
  }

  /** GET /api/investigationController/ixWithoutSamples */
  getIxWithoutSamples(): Observable<InvestigationControllerIxWithoutSamplesView[]> {
    return this.http.get<InvestigationControllerIxWithoutSamplesView[]>('/api/investigationController/ixWithoutSamples');
  }

  /** POST /api/investigationController/listAllIxs */
  listAllIxs(): Observable<void> {
    return this.http.post<void>('/api/investigationController/listAllIxs', null);
  }

  /** POST /api/investigationController/listDeletedIxs */
  listDeletedIxs(): Observable<void> {
    return this.http.post<void>('/api/investigationController/listDeletedIxs', null);
  }

  /** GET /api/investigationController/listMasterItemsOnly */
  getListMasterItemsOnly(): Observable<boolean> {
    return this.http.get<boolean>('/api/investigationController/listMasterItemsOnly');
  }

  /** POST /api/investigationController/makeSymanticTypeForAllIx */
  makeSymanticTypeForAllIx(body: InvestigationControllerMakeSymanticTypeForAllIxRequest): Observable<void> {
    return this.http.post<void>('/api/investigationController/makeSymanticTypeForAllIx', body);
  }

  /** POST /api/investigationController/markSelectedActive */
  markSelectedActive(): Observable<void> {
    return this.http.post<void>('/api/investigationController/markSelectedActive', null);
  }

  /** POST /api/investigationController/markSelectedInactive */
  markSelectedInactive(): Observable<void> {
    return this.http.post<void>('/api/investigationController/markSelectedInactive', null);
  }

  /** POST /api/investigationController/navigateToAddInvestigation */
  navigateToAddInvestigation(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToAddInvestigation', null);
  }

  /** POST /api/investigationController/navigateToAddInvestigationForAdmin */
  navigateToAddInvestigationForAdmin(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToAddInvestigationForAdmin', null);
  }

  /** POST /api/investigationController/navigateToAddInvestigationForLab */
  navigateToAddInvestigationForLab(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToAddInvestigationForLab', null);
  }

  /** POST /api/investigationController/navigateToAddInvestigationForLabForExport */
  navigateToAddInvestigationForLabForExport(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToAddInvestigationForLabForExport', null);
  }

  /** POST /api/investigationController/navigateToEditPathologyFormat */
  navigateToEditPathologyFormat(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToEditPathologyFormat', null);
  }

  /** POST /api/investigationController/navigateToLimsAdminIndex */
  navigateToLimsAdminIndex(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToLimsAdminIndex', null);
  }

  /** POST /api/investigationController/navigateToListInvestigation */
  navigateToListInvestigation(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToListInvestigation', null);
  }

  /** POST /api/investigationController/navigateToListInvestigationsForAdmin */
  navigateToListInvestigationsForAdmin(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToListInvestigationsForAdmin', null);
  }

  /** POST /api/investigationController/navigateToListReportFormats */
  navigateToListReportFormats(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToListReportFormats', null);
  }

  /** POST /api/investigationController/navigateToManageInvestigation */
  navigateToManageInvestigation(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToManageInvestigation', null);
  }

  /** POST /api/investigationController/navigateToManageInvestigationForEmr */
  navigateToManageInvestigationForEmr(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToManageInvestigationForEmr', null);
  }

  /** POST /api/investigationController/navigateToManageInvestigationsForDevelopers */
  navigateToManageInvestigationsForDevelopers(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToManageInvestigationsForDevelopers', null);
  }

  /** POST /api/investigationController/navigateToMultipleInvestigationUpdate */
  navigateToMultipleInvestigationUpdate(): Observable<void> {
    return this.http.post<void>('/api/investigationController/navigateToMultipleInvestigationUpdate', null);
  }

  /** POST /api/investigationController/prepareAdd */
  prepareAdd(): Observable<void> {
    return this.http.post<void>('/api/investigationController/prepareAdd', null);
  }

  /** POST /api/investigationController/prepareSelectedReportSamples */
  prepareSelectedReportSamples(): Observable<void> {
    return this.http.post<void>('/api/investigationController/prepareSelectedReportSamples', null);
  }

  /** POST /api/investigationController/removeSelectedItems */
  removeSelectedItems(): Observable<void> {
    return this.http.post<void>('/api/investigationController/removeSelectedItems', null);
  }

  /** POST /api/investigationController/reportItemsToWorksheetItems */
  reportItemsToWorksheetItems(): Observable<void> {
    return this.http.post<void>('/api/investigationController/reportItemsToWorksheetItems', null);
  }

  /** GET /api/investigationController/reportedAs */
  getReportedAs(): Observable<boolean> {
    return this.http.get<boolean>('/api/investigationController/reportedAs');
  }

  /** GET /api/investigationController/selectText */
  getSelectText(): Observable<string> {
    return this.http.get<string>('/api/investigationController/selectText');
  }

  /** POST /api/investigationController/toAddManyIx */
  toAddManyIx(): Observable<void> {
    return this.http.post<void>('/api/investigationController/toAddManyIx', null);
  }

  /** POST /api/investigationController/toManageInvestigationDetails */
  toManageInvestigationDetails(): Observable<void> {
    return this.http.post<void>('/api/investigationController/toManageInvestigationDetails', null);
  }

  /** POST /api/investigationController/unDeleteSelectedItems */
  unDeleteSelectedItems(): Observable<void> {
    return this.http.post<void>('/api/investigationController/unDeleteSelectedItems', null);
  }

  /** POST /api/investigationController/uploadExcelToCreateAnInvestigations */
  uploadExcelToCreateAnInvestigations(): Observable<void> {
    return this.http.post<void>('/api/investigationController/uploadExcelToCreateAnInvestigations', null);
  }

  /** POST /api/investigationController/uploadJsonToCreateAnInvestigations */
  uploadJsonToCreateAnInvestigations(): Observable<void> {
    return this.http.post<void>('/api/investigationController/uploadJsonToCreateAnInvestigations', null);
  }
}
