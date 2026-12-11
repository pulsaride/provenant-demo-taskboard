// Typed client of the REST endpoints that replace the JSF backing bean `labAmppController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LabAmppControllerAmppAuditEventsView, LabAmppControllerLabAmppListDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabAmppControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/labAmppController/amppAuditEvents */
  getAmppAuditEvents(): Observable<LabAmppControllerAmppAuditEventsView[]> {
    return this.http.get<LabAmppControllerAmppAuditEventsView[]>('/api/labAmppController/amppAuditEvents');
  }

  /** POST /api/labAmppController/fillAmppAuditEvents */
  fillAmppAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/labAmppController/fillAmppAuditEvents', null);
  }

  /** GET /api/labAmppController/labAmppListDtos */
  getLabAmppListDtos(): Observable<LabAmppControllerLabAmppListDtosView[]> {
    return this.http.get<LabAmppControllerLabAmppListDtosView[]>('/api/labAmppController/labAmppListDtos');
  }

  /** POST /api/labAmppController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/labAmppController/setFilterToActive', null);
  }

  /** POST /api/labAmppController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/labAmppController/setFilterToAll', null);
  }

  /** POST /api/labAmppController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/labAmppController/setFilterToInactive', null);
  }

  /** POST /api/labAmppController/toggleAmppStatus */
  toggleAmppStatus(): Observable<void> {
    return this.http.post<void>('/api/labAmppController/toggleAmppStatus', null);
  }
}
