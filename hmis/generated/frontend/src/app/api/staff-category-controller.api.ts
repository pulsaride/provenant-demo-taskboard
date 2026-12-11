// Typed client of the REST endpoints that replace the JSF backing bean `staffCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StaffCategoryControllerDeleteRequest, StaffCategoryControllerPrepareAddRequest, StaffCategoryControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/staffCategoryController/delete */
  delete(body: StaffCategoryControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/staffCategoryController/delete', body);
  }

  /** POST /api/staffCategoryController/prepareAdd */
  prepareAdd(body: StaffCategoryControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/staffCategoryController/prepareAdd', body);
  }

  /** POST /api/staffCategoryController/saveSelected */
  saveSelected(body: StaffCategoryControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/staffCategoryController/saveSelected', body);
  }
}
