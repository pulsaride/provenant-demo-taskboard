// Typed client of the REST endpoints that replace the JSF backing bean `labVtmController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LabVtmControllerLabVtmListDtosView, LabVtmControllerVtmAuditEventsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabVtmControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/labVtmController/fillVtmAuditEvents */
  fillVtmAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/labVtmController/fillVtmAuditEvents', null);
  }

  /** GET /api/labVtmController/labVtmListDtos */
  getLabVtmListDtos(): Observable<LabVtmControllerLabVtmListDtosView[]> {
    return this.http.get<LabVtmControllerLabVtmListDtosView[]>('/api/labVtmController/labVtmListDtos');
  }

  /** POST /api/labVtmController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/labVtmController/setFilterToActive', null);
  }

  /** POST /api/labVtmController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/labVtmController/setFilterToAll', null);
  }

  /** POST /api/labVtmController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/labVtmController/setFilterToInactive', null);
  }

  /** POST /api/labVtmController/toggleVtmStatus */
  toggleVtmStatus(): Observable<void> {
    return this.http.post<void>('/api/labVtmController/toggleVtmStatus', null);
  }

  /** GET /api/labVtmController/vtmAuditEvents */
  getVtmAuditEvents(): Observable<LabVtmControllerVtmAuditEventsView[]> {
    return this.http.get<LabVtmControllerVtmAuditEventsView[]>('/api/labVtmController/vtmAuditEvents');
  }
}
