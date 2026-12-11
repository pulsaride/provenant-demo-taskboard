// Typed client of the REST endpoints that replace the JSF backing bean `storeVtmController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreVtmControllerStoreVtmListDtosView, StoreVtmControllerVtmAuditEventsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreVtmControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeVtmController/fillVtmAuditEvents */
  fillVtmAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/storeVtmController/fillVtmAuditEvents', null);
  }

  /** POST /api/storeVtmController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/storeVtmController/setFilterToActive', null);
  }

  /** POST /api/storeVtmController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/storeVtmController/setFilterToAll', null);
  }

  /** POST /api/storeVtmController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/storeVtmController/setFilterToInactive', null);
  }

  /** GET /api/storeVtmController/storeVtmListDtos */
  getStoreVtmListDtos(): Observable<StoreVtmControllerStoreVtmListDtosView[]> {
    return this.http.get<StoreVtmControllerStoreVtmListDtosView[]>('/api/storeVtmController/storeVtmListDtos');
  }

  /** POST /api/storeVtmController/toggleVtmStatus */
  toggleVtmStatus(): Observable<void> {
    return this.http.post<void>('/api/storeVtmController/toggleVtmStatus', null);
  }

  /** GET /api/storeVtmController/vtmAuditEvents */
  getVtmAuditEvents(): Observable<StoreVtmControllerVtmAuditEventsView[]> {
    return this.http.get<StoreVtmControllerVtmAuditEventsView[]>('/api/storeVtmController/vtmAuditEvents');
  }
}
