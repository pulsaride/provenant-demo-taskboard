// Typed client of the REST endpoints that replace the JSF backing bean `institutionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InstitutionControllerDeleteAgencyRequest, InstitutionControllerDeleteSiteRequest, InstitutionControllerFormatAgentSerialRequest, InstitutionControllerInstitutionAuditEventsView, InstitutionControllerPrepareAddAgencyRequest, InstitutionControllerPrepareAddSiteRequest, InstitutionControllerSaveSelectedAgencyRequest, InstitutionControllerSaveSelectedSiteRequest, InstitutionControllerUpdateAgentCreditLimitRequest, InstitutionControllerUpdateCollectingCentreCreditLimitRequest, InstitutionType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InstitutionControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/institutionController/deleteAgency */
  deleteAgency(body: InstitutionControllerDeleteAgencyRequest): Observable<void> {
    return this.http.post<void>('/api/institutionController/deleteAgency', body);
  }

  /** POST /api/institutionController/deleteInstitution */
  deleteInstitution(): Observable<void> {
    return this.http.post<void>('/api/institutionController/deleteInstitution', null);
  }

  /** POST /api/institutionController/deleteSite */
  deleteSite(body: InstitutionControllerDeleteSiteRequest): Observable<void> {
    return this.http.post<void>('/api/institutionController/deleteSite', body);
  }

  /** POST /api/institutionController/detectDuplicateInstitutions */
  detectDuplicateInstitutions(): Observable<void> {
    return this.http.post<void>('/api/institutionController/detectDuplicateInstitutions', null);
  }

  /** POST /api/institutionController/fetchSelectedAgencys */
  fetchSelectedAgencys(body: string): Observable<void> {
    return this.http.post<void>('/api/institutionController/fetchSelectedAgencys', body);
  }

  /** POST /api/institutionController/fillInstitutionAuditEvents */
  fillInstitutionAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/institutionController/fillInstitutionAuditEvents', null);
  }

  /** POST /api/institutionController/fillRetiredInstitution */
  fillRetiredInstitution(body: InstitutionType): Observable<void> {
    return this.http.post<void>('/api/institutionController/fillRetiredInstitution', body);
  }

  /** GET /api/institutionController/filterStatusDisplay */
  getFilterStatusDisplay(): Observable<string> {
    return this.http.get<string>('/api/institutionController/filterStatusDisplay');
  }

  /** POST /api/institutionController/formatAgentSerial */
  formatAgentSerial(body: InstitutionControllerFormatAgentSerialRequest): Observable<void> {
    return this.http.post<void>('/api/institutionController/formatAgentSerial', body);
  }

  /** GET /api/institutionController/institutionAuditEvents */
  getInstitutionAuditEvents(): Observable<InstitutionControllerInstitutionAuditEventsView[]> {
    return this.http.get<InstitutionControllerInstitutionAuditEventsView[]>('/api/institutionController/institutionAuditEvents');
  }

  /** GET /api/institutionController/institutionType */
  getInstitutionType(): Observable<InstitutionType> {
    return this.http.get<InstitutionType>('/api/institutionController/institutionType');
  }

  /** GET /api/institutionController/institutionTypes~1 */
  getInstitutionTypes$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/institutionController/institutionTypes~1');
  }

  /** GET /api/institutionController/institutionTypes~2 */
  getInstitutionTypes$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/institutionController/institutionTypes~2');
  }

  /** POST /api/institutionController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/institutionController/makeNull', null);
  }

  /** POST /api/institutionController/navigateToDuplicateInstitutions */
  navigateToDuplicateInstitutions(): Observable<void> {
    return this.http.post<void>('/api/institutionController/navigateToDuplicateInstitutions', null);
  }

  /** POST /api/institutionController/navigatetoActivateInstitutions */
  navigatetoActivateInstitutions(): Observable<void> {
    return this.http.post<void>('/api/institutionController/navigatetoActivateInstitutions', null);
  }

  /** POST /api/institutionController/prepareAddAgency */
  prepareAddAgency(body: InstitutionControllerPrepareAddAgencyRequest): Observable<void> {
    return this.http.post<void>('/api/institutionController/prepareAddAgency', body);
  }

  /** POST /api/institutionController/prepareAddSite */
  prepareAddSite(body: InstitutionControllerPrepareAddSiteRequest): Observable<void> {
    return this.http.post<void>('/api/institutionController/prepareAddSite', body);
  }

  /** POST /api/institutionController/removeSelectedItems */
  removeSelectedItems(): Observable<void> {
    return this.http.post<void>('/api/institutionController/removeSelectedItems', null);
  }

  /** POST /api/institutionController/saveSelectedAgency */
  saveSelectedAgency(body: InstitutionControllerSaveSelectedAgencyRequest): Observable<void> {
    return this.http.post<void>('/api/institutionController/saveSelectedAgency', body);
  }

  /** POST /api/institutionController/saveSelectedSite */
  saveSelectedSite(body: InstitutionControllerSaveSelectedSiteRequest): Observable<void> {
    return this.http.post<void>('/api/institutionController/saveSelectedSite', body);
  }

  /** GET /api/institutionController/selectText */
  getSelectText(): Observable<string> {
    return this.http.get<string>('/api/institutionController/selectText');
  }

  /** POST /api/institutionController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/institutionController/setFilterToActive', null);
  }

  /** POST /api/institutionController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/institutionController/setFilterToAll', null);
  }

  /** POST /api/institutionController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/institutionController/setFilterToInactive', null);
  }

  /** POST /api/institutionController/toAddNewInstitution */
  toAddNewInstitution(): Observable<void> {
    return this.http.post<void>('/api/institutionController/toAddNewInstitution', null);
  }

  /** POST /api/institutionController/toAdminManageInstitutions */
  toAdminManageInstitutions(): Observable<void> {
    return this.http.post<void>('/api/institutionController/toAdminManageInstitutions', null);
  }

  /** POST /api/institutionController/toEditInstitution */
  toEditInstitution(): Observable<void> {
    return this.http.post<void>('/api/institutionController/toEditInstitution', null);
  }

  /** POST /api/institutionController/toListInstitutions */
  toListInstitutions(): Observable<void> {
    return this.http.post<void>('/api/institutionController/toListInstitutions', null);
  }

  /** POST /api/institutionController/toggleInstitutionStatus */
  toggleInstitutionStatus(): Observable<void> {
    return this.http.post<void>('/api/institutionController/toggleInstitutionStatus', null);
  }

  /** POST /api/institutionController/toggleSiteStatus */
  toggleSiteStatus(): Observable<void> {
    return this.http.post<void>('/api/institutionController/toggleSiteStatus', null);
  }

  /** POST /api/institutionController/updateAgentCreditLimit */
  updateAgentCreditLimit(body: InstitutionControllerUpdateAgentCreditLimitRequest): Observable<void> {
    return this.http.post<void>('/api/institutionController/updateAgentCreditLimit', body);
  }

  /** POST /api/institutionController/updateCollectingCentreCreditLimit */
  updateCollectingCentreCreditLimit(body: InstitutionControllerUpdateCollectingCentreCreditLimitRequest): Observable<void> {
    return this.http.post<void>('/api/institutionController/updateCollectingCentreCreditLimit', body);
  }
}
