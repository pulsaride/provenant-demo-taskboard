// Typed client of the REST endpoints that replace the JSF backing bean `storeAmpController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreAmpControllerAmpAuditEventsView, StoreAmpControllerStoreAmpListDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreAmpControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeAmpController/ampAuditEvents */
  getAmpAuditEvents(): Observable<StoreAmpControllerAmpAuditEventsView[]> {
    return this.http.get<StoreAmpControllerAmpAuditEventsView[]>('/api/storeAmpController/ampAuditEvents');
  }

  /** POST /api/storeAmpController/cancel */
  cancel(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/cancel', null);
  }

  /** POST /api/storeAmpController/createStoreItemsWithRetierd */
  createStoreItemsWithRetierd(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/createStoreItemsWithRetierd', null);
  }

  /** POST /api/storeAmpController/delete */
  delete(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/delete', null);
  }

  /** POST /api/storeAmpController/edit */
  edit(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/edit', null);
  }

  /** POST /api/storeAmpController/generateCode */
  generateCode(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/generateCode', null);
  }

  /** POST /api/storeAmpController/prepareAdd */
  prepareAdd(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/prepareAdd', null);
  }

  /** POST /api/storeAmpController/refreshAuditEvents */
  refreshAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/refreshAuditEvents', null);
  }

  /** POST /api/storeAmpController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/setFilterToActive', null);
  }

  /** POST /api/storeAmpController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/setFilterToAll', null);
  }

  /** POST /api/storeAmpController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/setFilterToInactive', null);
  }

  /** GET /api/storeAmpController/storeAmpListDtos */
  getStoreAmpListDtos(): Observable<StoreAmpControllerStoreAmpListDtosView[]> {
    return this.http.get<StoreAmpControllerStoreAmpListDtosView[]>('/api/storeAmpController/storeAmpListDtos');
  }

  /** POST /api/storeAmpController/toggleAmpStatus */
  toggleAmpStatus(): Observable<void> {
    return this.http.post<void>('/api/storeAmpController/toggleAmpStatus', null);
  }
}
