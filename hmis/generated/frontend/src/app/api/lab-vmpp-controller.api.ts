// Typed client of the REST endpoints that replace the JSF backing bean `labVmppController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LabVmppControllerLabVmppListDtosView, LabVmppControllerVmppAuditEventsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabVmppControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/labVmppController/fillVmppAuditEvents */
  fillVmppAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/labVmppController/fillVmppAuditEvents', null);
  }

  /** GET /api/labVmppController/labVmppListDtos */
  getLabVmppListDtos(): Observable<LabVmppControllerLabVmppListDtosView[]> {
    return this.http.get<LabVmppControllerLabVmppListDtosView[]>('/api/labVmppController/labVmppListDtos');
  }

  /** POST /api/labVmppController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/labVmppController/setFilterToActive', null);
  }

  /** POST /api/labVmppController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/labVmppController/setFilterToAll', null);
  }

  /** POST /api/labVmppController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/labVmppController/setFilterToInactive', null);
  }

  /** POST /api/labVmppController/toggleVmppStatus */
  toggleVmppStatus(): Observable<void> {
    return this.http.post<void>('/api/labVmppController/toggleVmppStatus', null);
  }

  /** GET /api/labVmppController/vmppAuditEvents */
  getVmppAuditEvents(): Observable<LabVmppControllerVmppAuditEventsView[]> {
    return this.http.get<LabVmppControllerVmppAuditEventsView[]>('/api/labVmppController/vmppAuditEvents');
  }
}
