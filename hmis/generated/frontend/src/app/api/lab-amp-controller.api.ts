// Typed client of the REST endpoints that replace the JSF backing bean `labAmpController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LabAmpControllerAmpAuditEventsView, LabAmpControllerLabAmpListDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabAmpControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/labAmpController/ampAuditEvents */
  getAmpAuditEvents(): Observable<LabAmpControllerAmpAuditEventsView[]> {
    return this.http.get<LabAmpControllerAmpAuditEventsView[]>('/api/labAmpController/ampAuditEvents');
  }

  /** POST /api/labAmpController/cancel */
  cancel(): Observable<void> {
    return this.http.post<void>('/api/labAmpController/cancel', null);
  }

  /** POST /api/labAmpController/delete */
  delete(): Observable<void> {
    return this.http.post<void>('/api/labAmpController/delete', null);
  }

  /** POST /api/labAmpController/edit */
  edit(): Observable<void> {
    return this.http.post<void>('/api/labAmpController/edit', null);
  }

  /** POST /api/labAmpController/generateCode */
  generateCode(): Observable<void> {
    return this.http.post<void>('/api/labAmpController/generateCode', null);
  }

  /** GET /api/labAmpController/labAmpListDtos */
  getLabAmpListDtos(): Observable<LabAmpControllerLabAmpListDtosView[]> {
    return this.http.get<LabAmpControllerLabAmpListDtosView[]>('/api/labAmpController/labAmpListDtos');
  }

  /** POST /api/labAmpController/prepareAdd */
  prepareAdd(): Observable<void> {
    return this.http.post<void>('/api/labAmpController/prepareAdd', null);
  }

  /** POST /api/labAmpController/refreshAuditEvents */
  refreshAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/labAmpController/refreshAuditEvents', null);
  }

  /** POST /api/labAmpController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/labAmpController/setFilterToActive', null);
  }

  /** POST /api/labAmpController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/labAmpController/setFilterToAll', null);
  }

  /** POST /api/labAmpController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/labAmpController/setFilterToInactive', null);
  }

  /** POST /api/labAmpController/toggleAmpStatus */
  toggleAmpStatus(): Observable<void> {
    return this.http.post<void>('/api/labAmpController/toggleAmpStatus', null);
  }
}
