// Typed client of the REST endpoints that replace the JSF backing bean `dischargeConditionController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DischargeConditionControllerDeleteRequest, DischargeConditionControllerDownloadAsExcelRequest, DischargeConditionControllerPrepareAddRequest, DischargeConditionControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DischargeConditionControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/dischargeConditionController/delete */
  delete(body: DischargeConditionControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/dischargeConditionController/delete', body);
  }

  /** POST /api/dischargeConditionController/downloadAsExcel */
  downloadAsExcel(body: DischargeConditionControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/dischargeConditionController/downloadAsExcel', body);
  }

  /** POST /api/dischargeConditionController/prepareAdd */
  prepareAdd(body: DischargeConditionControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/dischargeConditionController/prepareAdd', body);
  }

  /** POST /api/dischargeConditionController/saveSelected */
  saveSelected(body: DischargeConditionControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/dischargeConditionController/saveSelected', body);
  }
}
