// Typed client of the REST endpoints that replace the JSF backing bean `dosageFormController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DosageFormControllerDeleteRequest, DosageFormControllerDownloadAsExcelRequest, DosageFormControllerPrepareAddRequest, DosageFormControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DosageFormControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/dosageFormController/delete */
  delete(body: DosageFormControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/dosageFormController/delete', body);
  }

  /** POST /api/dosageFormController/downloadAsExcel */
  downloadAsExcel(body: DosageFormControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/dosageFormController/downloadAsExcel', body);
  }

  /** GET /api/dosageFormController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/dosageFormController/items');
  }

  /** POST /api/dosageFormController/prepareAdd */
  prepareAdd(body: DosageFormControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/dosageFormController/prepareAdd', body);
  }

  /** POST /api/dosageFormController/saveSelected */
  saveSelected(body: DosageFormControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/dosageFormController/saveSelected', body);
  }
}
