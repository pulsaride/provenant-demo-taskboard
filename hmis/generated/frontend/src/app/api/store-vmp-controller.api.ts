// Typed client of the REST endpoints that replace the JSF backing bean `storeVmpController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreVmpControllerStoreVmpListDtosView, StoreVmpControllerVmpAuditEventsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreVmpControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeVmpController/cancel */
  cancel(): Observable<void> {
    return this.http.post<void>('/api/storeVmpController/cancel', null);
  }

  /** POST /api/storeVmpController/delete */
  delete(): Observable<void> {
    return this.http.post<void>('/api/storeVmpController/delete', null);
  }

  /** POST /api/storeVmpController/edit */
  edit(): Observable<void> {
    return this.http.post<void>('/api/storeVmpController/edit', null);
  }

  /** POST /api/storeVmpController/fillVmpAuditEvents */
  fillVmpAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/storeVmpController/fillVmpAuditEvents', null);
  }

  /** POST /api/storeVmpController/prepareAdd */
  prepareAdd(): Observable<void> {
    return this.http.post<void>('/api/storeVmpController/prepareAdd', null);
  }

  /** POST /api/storeVmpController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/storeVmpController/setFilterToActive', null);
  }

  /** POST /api/storeVmpController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/storeVmpController/setFilterToAll', null);
  }

  /** POST /api/storeVmpController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/storeVmpController/setFilterToInactive', null);
  }

  /** GET /api/storeVmpController/storeVmpListDtos */
  getStoreVmpListDtos(): Observable<StoreVmpControllerStoreVmpListDtosView[]> {
    return this.http.get<StoreVmpControllerStoreVmpListDtosView[]>('/api/storeVmpController/storeVmpListDtos');
  }

  /** POST /api/storeVmpController/toggleVmpStatus */
  toggleVmpStatus(): Observable<void> {
    return this.http.post<void>('/api/storeVmpController/toggleVmpStatus', null);
  }

  /** GET /api/storeVmpController/vmpAuditEvents */
  getVmpAuditEvents(): Observable<StoreVmpControllerVmpAuditEventsView[]> {
    return this.http.get<StoreVmpControllerVmpAuditEventsView[]>('/api/storeVmpController/vmpAuditEvents');
  }
}
