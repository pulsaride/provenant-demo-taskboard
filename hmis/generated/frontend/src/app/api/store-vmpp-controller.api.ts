// Typed client of the REST endpoints that replace the JSF backing bean `storeVmppController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreVmppControllerStoreVmppListDtosView, StoreVmppControllerVmppAuditEventsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreVmppControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeVmppController/fillVmppAuditEvents */
  fillVmppAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/storeVmppController/fillVmppAuditEvents', null);
  }

  /** POST /api/storeVmppController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/storeVmppController/setFilterToActive', null);
  }

  /** POST /api/storeVmppController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/storeVmppController/setFilterToAll', null);
  }

  /** POST /api/storeVmppController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/storeVmppController/setFilterToInactive', null);
  }

  /** GET /api/storeVmppController/storeVmppListDtos */
  getStoreVmppListDtos(): Observable<StoreVmppControllerStoreVmppListDtosView[]> {
    return this.http.get<StoreVmppControllerStoreVmppListDtosView[]>('/api/storeVmppController/storeVmppListDtos');
  }

  /** POST /api/storeVmppController/toggleVmppStatus */
  toggleVmppStatus(): Observable<void> {
    return this.http.post<void>('/api/storeVmppController/toggleVmppStatus', null);
  }

  /** GET /api/storeVmppController/vmppAuditEvents */
  getVmppAuditEvents(): Observable<StoreVmppControllerVmppAuditEventsView[]> {
    return this.http.get<StoreVmppControllerVmppAuditEventsView[]>('/api/storeVmppController/vmppAuditEvents');
  }
}
