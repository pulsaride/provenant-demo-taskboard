// Typed client of the REST endpoints that replace the JSF backing bean `planController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PlanControllerDeleteRequest, PlanControllerDownloadAsExcelRequest, PlanControllerPrepareAddRequest, PlanControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PlanControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/planController/delete */
  delete(body: PlanControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/planController/delete', body);
  }

  /** POST /api/planController/downloadAsExcel */
  downloadAsExcel(body: PlanControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/planController/downloadAsExcel', body);
  }

  /** POST /api/planController/navigateToManagePlans */
  navigateToManagePlans(): Observable<void> {
    return this.http.post<void>('/api/planController/navigateToManagePlans', null);
  }

  /** POST /api/planController/prepareAdd */
  prepareAdd(body: PlanControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/planController/prepareAdd', body);
  }

  /** POST /api/planController/saveSelected */
  saveSelected(body: PlanControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/planController/saveSelected', body);
  }
}
