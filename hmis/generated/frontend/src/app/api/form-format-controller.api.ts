// Typed client of the REST endpoints that replace the JSF backing bean `formFormatController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FormFormatControllerDeleteRequest, FormFormatControllerFillStaffDetailReportRequest, FormFormatControllerPrepareAddRequest, FormFormatControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class FormFormatControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/formFormatController/delete */
  delete(body: FormFormatControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/formFormatController/delete', body);
  }

  /** POST /api/formFormatController/fillStaffDetailReport */
  fillStaffDetailReport(body: FormFormatControllerFillStaffDetailReportRequest): Observable<void> {
    return this.http.post<void>('/api/formFormatController/fillStaffDetailReport', body);
  }

  /** GET /api/formFormatController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/formFormatController/items');
  }

  /** POST /api/formFormatController/navigateToManageForms */
  navigateToManageForms(): Observable<void> {
    return this.http.post<void>('/api/formFormatController/navigateToManageForms', null);
  }

  /** POST /api/formFormatController/prepareAdd */
  prepareAdd(body: FormFormatControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/formFormatController/prepareAdd', body);
  }

  /** POST /api/formFormatController/saveSelected */
  saveSelected(body: FormFormatControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/formFormatController/saveSelected', body);
  }
}
