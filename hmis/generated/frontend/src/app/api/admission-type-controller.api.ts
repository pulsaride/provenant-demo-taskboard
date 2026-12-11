// Typed client of the REST endpoints that replace the JSF backing bean `admissionTypeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionTypeControllerCategoryItemListView, AdmissionTypeControllerDeleteRequest, AdmissionTypeControllerPrepareAddRequest, AdmissionTypeControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AdmissionTypeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/admissionTypeController/categoryItemList */
  getCategoryItemList(): Observable<AdmissionTypeControllerCategoryItemListView[]> {
    return this.http.get<AdmissionTypeControllerCategoryItemListView[]>('/api/admissionTypeController/categoryItemList');
  }

  /** POST /api/admissionTypeController/delete */
  delete(body: AdmissionTypeControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/admissionTypeController/delete', body);
  }

  /** POST /api/admissionTypeController/navigateToManageAdmissionTypes */
  navigateToManageAdmissionTypes(): Observable<void> {
    return this.http.post<void>('/api/admissionTypeController/navigateToManageAdmissionTypes', null);
  }

  /** POST /api/admissionTypeController/prepareAdd */
  prepareAdd(body: AdmissionTypeControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/admissionTypeController/prepareAdd', body);
  }

  /** POST /api/admissionTypeController/saveSelected */
  saveSelected(body: AdmissionTypeControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/admissionTypeController/saveSelected', body);
  }
}
