// Typed client of the REST endpoints that replace the JSF backing bean `doctorSpecialityController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DoctorSpecialityControllerDeleteRequest, DoctorSpecialityControllerDownloadAsExcelRequest, DoctorSpecialityControllerPrepareAddRequest, DoctorSpecialityControllerSaveSelectedRequest, DoctorSpecialityControllerSelectedView, DoctorSpecialityControllerUpdateSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DoctorSpecialityControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/doctorSpecialityController/delete */
  delete(body: DoctorSpecialityControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/doctorSpecialityController/delete', body);
  }

  /** POST /api/doctorSpecialityController/deleteSelected */
  deleteSelected(): Observable<void> {
    return this.http.post<void>('/api/doctorSpecialityController/deleteSelected', null);
  }

  /** POST /api/doctorSpecialityController/downloadAsExcel */
  downloadAsExcel(body: DoctorSpecialityControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/doctorSpecialityController/downloadAsExcel', body);
  }

  /** POST /api/doctorSpecialityController/prepareAdd */
  prepareAdd(body: DoctorSpecialityControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/doctorSpecialityController/prepareAdd', body);
  }

  /** POST /api/doctorSpecialityController/prepareCreate */
  prepareCreate(): Observable<void> {
    return this.http.post<void>('/api/doctorSpecialityController/prepareCreate', null);
  }

  /** POST /api/doctorSpecialityController/saveSelected */
  saveSelected(body: DoctorSpecialityControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/doctorSpecialityController/saveSelected', body);
  }

  /** GET /api/doctorSpecialityController/selectText */
  getSelectText(): Observable<string> {
    return this.http.get<string>('/api/doctorSpecialityController/selectText');
  }

  /** GET /api/doctorSpecialityController/selected */
  getSelected(): Observable<DoctorSpecialityControllerSelectedView> {
    return this.http.get<DoctorSpecialityControllerSelectedView>('/api/doctorSpecialityController/selected');
  }

  /** POST /api/doctorSpecialityController/updateSelected */
  updateSelected(body: DoctorSpecialityControllerUpdateSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/doctorSpecialityController/updateSelected', body);
  }
}
