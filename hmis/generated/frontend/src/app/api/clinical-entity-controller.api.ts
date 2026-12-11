// Typed client of the REST endpoints that replace the JSF backing bean `clinicalEntityController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClinicalEntityControllerDeleteRequest, ClinicalEntityControllerPrepareAddRequest, ClinicalEntityControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ClinicalEntityControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/clinicalEntityController/bloodGroup */
  getBloodGroup(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/clinicalEntityController/bloodGroup');
  }

  /** GET /api/clinicalEntityController/civilStatus */
  getCivilStatus(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/clinicalEntityController/civilStatus');
  }

  /** POST /api/clinicalEntityController/delete */
  delete(body: ClinicalEntityControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/clinicalEntityController/delete', body);
  }

  /** GET /api/clinicalEntityController/ehnicity */
  getEhnicity(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/clinicalEntityController/ehnicity');
  }

  /** POST /api/clinicalEntityController/navigateToManageBloodGroups */
  navigateToManageBloodGroups(): Observable<void> {
    return this.http.post<void>('/api/clinicalEntityController/navigateToManageBloodGroups', null);
  }

  /** POST /api/clinicalEntityController/navigateToManageCivilStatuses */
  navigateToManageCivilStatuses(): Observable<void> {
    return this.http.post<void>('/api/clinicalEntityController/navigateToManageCivilStatuses', null);
  }

  /** POST /api/clinicalEntityController/navigateToManageClinicalEntities */
  navigateToManageClinicalEntities(): Observable<void> {
    return this.http.post<void>('/api/clinicalEntityController/navigateToManageClinicalEntities', null);
  }

  /** POST /api/clinicalEntityController/navigateToManageOccupations */
  navigateToManageOccupations(): Observable<void> {
    return this.http.post<void>('/api/clinicalEntityController/navigateToManageOccupations', null);
  }

  /** POST /api/clinicalEntityController/navigateToManageRaces */
  navigateToManageRaces(): Observable<void> {
    return this.http.post<void>('/api/clinicalEntityController/navigateToManageRaces', null);
  }

  /** POST /api/clinicalEntityController/navigateToManageReligions */
  navigateToManageReligions(): Observable<void> {
    return this.http.post<void>('/api/clinicalEntityController/navigateToManageReligions', null);
  }

  /** GET /api/clinicalEntityController/occupation */
  getOccupation(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/clinicalEntityController/occupation');
  }

  /** POST /api/clinicalEntityController/prepareAdd */
  prepareAdd(body: ClinicalEntityControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/clinicalEntityController/prepareAdd', body);
  }

  /** GET /api/clinicalEntityController/races */
  getRaces(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/clinicalEntityController/races');
  }

  /** GET /api/clinicalEntityController/relationships */
  getRelationships(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/clinicalEntityController/relationships');
  }

  /** GET /api/clinicalEntityController/religion */
  getReligion(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/clinicalEntityController/religion');
  }

  /** POST /api/clinicalEntityController/saveSelected */
  saveSelected(body: ClinicalEntityControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/clinicalEntityController/saveSelected', body);
  }
}
