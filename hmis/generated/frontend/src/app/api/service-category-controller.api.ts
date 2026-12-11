// Typed client of the REST endpoints that replace the JSF backing bean `serviceCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServiceCategoryControllerDeleteRequest, ServiceCategoryControllerPrepareAddRequest, ServiceCategoryControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ServiceCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/serviceCategoryController/delete */
  delete(body: ServiceCategoryControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/serviceCategoryController/delete', body);
  }

  /** POST /api/serviceCategoryController/prepareAdd */
  prepareAdd(body: ServiceCategoryControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/serviceCategoryController/prepareAdd', body);
  }

  /** POST /api/serviceCategoryController/saveSelected */
  saveSelected(body: ServiceCategoryControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/serviceCategoryController/saveSelected', body);
  }
}
