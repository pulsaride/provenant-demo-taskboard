// Typed client of the REST endpoints that replace the JSF backing bean `storeAtmController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreAtmControllerAtmAuditEventsView, StoreAtmControllerStoreAtmListDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreAtmControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeAtmController/atmAuditEvents */
  getAtmAuditEvents(): Observable<StoreAtmControllerAtmAuditEventsView[]> {
    return this.http.get<StoreAtmControllerAtmAuditEventsView[]>('/api/storeAtmController/atmAuditEvents');
  }

  /** POST /api/storeAtmController/fillAtmAuditEvents */
  fillAtmAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/storeAtmController/fillAtmAuditEvents', null);
  }

  /** POST /api/storeAtmController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/storeAtmController/setFilterToActive', null);
  }

  /** POST /api/storeAtmController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/storeAtmController/setFilterToAll', null);
  }

  /** POST /api/storeAtmController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/storeAtmController/setFilterToInactive', null);
  }

  /** GET /api/storeAtmController/storeAtmListDtos */
  getStoreAtmListDtos(): Observable<StoreAtmControllerStoreAtmListDtosView[]> {
    return this.http.get<StoreAtmControllerStoreAtmListDtosView[]>('/api/storeAtmController/storeAtmListDtos');
  }

  /** POST /api/storeAtmController/toggleAtmStatus */
  toggleAtmStatus(): Observable<void> {
    return this.http.post<void>('/api/storeAtmController/toggleAtmStatus', null);
  }
}
