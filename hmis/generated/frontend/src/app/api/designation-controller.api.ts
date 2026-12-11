// Typed client of the REST endpoints that replace the JSF backing bean `designationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DesignationControllerDeleteRequest, DesignationControllerPrepareAddRequest, DesignationControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DesignationControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/designationController/delete */
  delete(body: DesignationControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/designationController/delete', body);
  }

  /** POST /api/designationController/prepareAdd */
  prepareAdd(body: DesignationControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/designationController/prepareAdd', body);
  }

  /** POST /api/designationController/saveSelected */
  saveSelected(body: DesignationControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/designationController/saveSelected', body);
  }
}
