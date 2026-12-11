// Typed client of the REST endpoints that replace the JSF backing bean `specialityController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SpecialityControllerDeleteRequest, SpecialityControllerDownloadAsExcelRequest, SpecialityControllerPrepareAddRequest, SpecialityControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SpecialityControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/specialityController/completeSpecialityNames */
  getCompleteSpecialityNames(params: { query?: string | null } = {}): Observable<string[]> {
    return this.http.get<string[]>('/api/specialityController/completeSpecialityNames', { params: query(params) });
  }

  /** POST /api/specialityController/convertSpecialities */
  convertSpecialities(): Observable<void> {
    return this.http.post<void>('/api/specialityController/convertSpecialities', null);
  }

  /** POST /api/specialityController/delete */
  delete(body: SpecialityControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/specialityController/delete', body);
  }

  /** POST /api/specialityController/downloadAsExcel */
  downloadAsExcel(body: SpecialityControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/specialityController/downloadAsExcel', body);
  }

  /** POST /api/specialityController/prepareAdd */
  prepareAdd(body: SpecialityControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/specialityController/prepareAdd', body);
  }

  /** POST /api/specialityController/saveSelected */
  saveSelected(body: SpecialityControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/specialityController/saveSelected', body);
  }
}
