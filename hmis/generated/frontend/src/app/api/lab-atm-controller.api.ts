// Typed client of the REST endpoints that replace the JSF backing bean `labAtmController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LabAtmControllerAtmAuditEventsView, LabAtmControllerLabAtmListDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabAtmControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/labAtmController/atmAuditEvents */
  getAtmAuditEvents(): Observable<LabAtmControllerAtmAuditEventsView[]> {
    return this.http.get<LabAtmControllerAtmAuditEventsView[]>('/api/labAtmController/atmAuditEvents');
  }

  /** POST /api/labAtmController/fillAtmAuditEvents */
  fillAtmAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/labAtmController/fillAtmAuditEvents', null);
  }

  /** GET /api/labAtmController/labAtmListDtos */
  getLabAtmListDtos(): Observable<LabAtmControllerLabAtmListDtosView[]> {
    return this.http.get<LabAtmControllerLabAtmListDtosView[]>('/api/labAtmController/labAtmListDtos');
  }

  /** POST /api/labAtmController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/labAtmController/setFilterToActive', null);
  }

  /** POST /api/labAtmController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/labAtmController/setFilterToAll', null);
  }

  /** POST /api/labAtmController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/labAtmController/setFilterToInactive', null);
  }

  /** POST /api/labAtmController/toggleAtmStatus */
  toggleAtmStatus(): Observable<void> {
    return this.http.post<void>('/api/labAtmController/toggleAtmStatus', null);
  }
}
