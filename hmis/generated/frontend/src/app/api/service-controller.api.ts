// Typed client of the REST endpoints that replace the JSF backing bean `serviceController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ServiceControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/serviceController/billedAs */
  getBilledAs(): Observable<boolean> {
    return this.http.get<boolean>('/api/serviceController/billedAs');
  }

  /** POST /api/serviceController/downloadServicesAsExcel */
  downloadServicesAsExcel(): Observable<void> {
    return this.http.post<void>('/api/serviceController/downloadServicesAsExcel', null);
  }

  /** GET /api/serviceController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/serviceController/institutionDepatrments');
  }

  /** POST /api/serviceController/listDeletedServices */
  listDeletedServices(): Observable<void> {
    return this.http.post<void>('/api/serviceController/listDeletedServices', null);
  }

  /** POST /api/serviceController/navigateToDownloadItems */
  navigateToDownloadItems(): Observable<void> {
    return this.http.post<void>('/api/serviceController/navigateToDownloadItems', null);
  }

  /** POST /api/serviceController/recreateModel */
  recreateModel(): Observable<void> {
    return this.http.post<void>('/api/serviceController/recreateModel', null);
  }

  /** POST /api/serviceController/removeSelectedItems */
  removeSelectedItems(): Observable<void> {
    return this.http.post<void>('/api/serviceController/removeSelectedItems', null);
  }

  /** GET /api/serviceController/reportedAs */
  getReportedAs(): Observable<boolean> {
    return this.http.get<boolean>('/api/serviceController/reportedAs');
  }

  /** GET /api/serviceController/selectRetiredText */
  getSelectRetiredText(): Observable<string> {
    return this.http.get<string>('/api/serviceController/selectRetiredText');
  }

  /** GET /api/serviceController/selectText */
  getSelectText(): Observable<string> {
    return this.http.get<string>('/api/serviceController/selectText');
  }

  /** GET /api/serviceController/sessionNumberType */
  getSessionNumberType(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/serviceController/sessionNumberType');
  }

  /** POST /api/serviceController/undeleteSelectedServices */
  undeleteSelectedServices(): Observable<void> {
    return this.http.post<void>('/api/serviceController/undeleteSelectedServices', null);
  }
}
