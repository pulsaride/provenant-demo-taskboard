// Typed client of the REST endpoints that replace the JSF backing bean `labVmpController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LabVmpControllerLabVmpListDtosView, LabVmpControllerVmpAuditEventsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabVmpControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/labVmpController/cancel */
  cancel(): Observable<void> {
    return this.http.post<void>('/api/labVmpController/cancel', null);
  }

  /** POST /api/labVmpController/delete */
  delete(): Observable<void> {
    return this.http.post<void>('/api/labVmpController/delete', null);
  }

  /** POST /api/labVmpController/edit */
  edit(): Observable<void> {
    return this.http.post<void>('/api/labVmpController/edit', null);
  }

  /** POST /api/labVmpController/fillVmpAuditEvents */
  fillVmpAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/labVmpController/fillVmpAuditEvents', null);
  }

  /** GET /api/labVmpController/labVmpListDtos */
  getLabVmpListDtos(): Observable<LabVmpControllerLabVmpListDtosView[]> {
    return this.http.get<LabVmpControllerLabVmpListDtosView[]>('/api/labVmpController/labVmpListDtos');
  }

  /** POST /api/labVmpController/prepareAdd */
  prepareAdd(): Observable<void> {
    return this.http.post<void>('/api/labVmpController/prepareAdd', null);
  }

  /** POST /api/labVmpController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/labVmpController/setFilterToActive', null);
  }

  /** POST /api/labVmpController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/labVmpController/setFilterToAll', null);
  }

  /** POST /api/labVmpController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/labVmpController/setFilterToInactive', null);
  }

  /** POST /api/labVmpController/toggleVmpStatus */
  toggleVmpStatus(): Observable<void> {
    return this.http.post<void>('/api/labVmpController/toggleVmpStatus', null);
  }

  /** GET /api/labVmpController/vmpAuditEvents */
  getVmpAuditEvents(): Observable<LabVmpControllerVmpAuditEventsView[]> {
    return this.http.get<LabVmpControllerVmpAuditEventsView[]>('/api/labVmpController/vmpAuditEvents');
  }
}
