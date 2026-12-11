// Typed client of the REST endpoints that replace the JSF backing bean `storeAmppController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreAmppControllerAmppAuditEventsView, StoreAmppControllerStoreAmppListDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreAmppControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeAmppController/amppAuditEvents */
  getAmppAuditEvents(): Observable<StoreAmppControllerAmppAuditEventsView[]> {
    return this.http.get<StoreAmppControllerAmppAuditEventsView[]>('/api/storeAmppController/amppAuditEvents');
  }

  /** POST /api/storeAmppController/fillAmppAuditEvents */
  fillAmppAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/storeAmppController/fillAmppAuditEvents', null);
  }

  /** POST /api/storeAmppController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/storeAmppController/setFilterToActive', null);
  }

  /** POST /api/storeAmppController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/storeAmppController/setFilterToAll', null);
  }

  /** POST /api/storeAmppController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/storeAmppController/setFilterToInactive', null);
  }

  /** GET /api/storeAmppController/storeAmppListDtos */
  getStoreAmppListDtos(): Observable<StoreAmppControllerStoreAmppListDtosView[]> {
    return this.http.get<StoreAmppControllerStoreAmppListDtosView[]>('/api/storeAmppController/storeAmppListDtos');
  }

  /** POST /api/storeAmppController/toggleAmppStatus */
  toggleAmppStatus(): Observable<void> {
    return this.http.post<void>('/api/storeAmppController/toggleAmppStatus', null);
  }
}
