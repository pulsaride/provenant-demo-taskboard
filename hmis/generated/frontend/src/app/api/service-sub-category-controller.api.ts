// Typed client of the REST endpoints that replace the JSF backing bean `serviceSubCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServiceSubCategoryControllerDeleteRequest, ServiceSubCategoryControllerPrepareAddRequest, ServiceSubCategoryControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ServiceSubCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/serviceSubCategoryController/delete */
  delete(body: ServiceSubCategoryControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/serviceSubCategoryController/delete', body);
  }

  /** POST /api/serviceSubCategoryController/prepareAdd */
  prepareAdd(body: ServiceSubCategoryControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/serviceSubCategoryController/prepareAdd', body);
  }

  /** POST /api/serviceSubCategoryController/saveSelected */
  saveSelected(body: ServiceSubCategoryControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/serviceSubCategoryController/saveSelected', body);
  }
}
