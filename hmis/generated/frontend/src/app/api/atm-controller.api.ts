// Typed client of the REST endpoints that replace the JSF backing bean `atmController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AtmControllerAtmAuditEventsView, AtmControllerItemsView, AtmControllerPharmacyAtmListDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AtmControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/atmController/atmAuditEvents */
  getAtmAuditEvents(): Observable<AtmControllerAtmAuditEventsView[]> {
    return this.http.get<AtmControllerAtmAuditEventsView[]>('/api/atmController/atmAuditEvents');
  }

  /** POST /api/atmController/fillAtmAuditEvents */
  fillAtmAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/atmController/fillAtmAuditEvents', null);
  }

  /** GET /api/atmController/items */
  getItems(): Observable<AtmControllerItemsView[]> {
    return this.http.get<AtmControllerItemsView[]>('/api/atmController/items');
  }

  /** POST /api/atmController/navigateToListAllAtms */
  navigateToListAllAtms(): Observable<void> {
    return this.http.post<void>('/api/atmController/navigateToListAllAtms', null);
  }

  /** GET /api/atmController/pharmacyAtmListDtos */
  getPharmacyAtmListDtos(): Observable<AtmControllerPharmacyAtmListDtosView[]> {
    return this.http.get<AtmControllerPharmacyAtmListDtosView[]>('/api/atmController/pharmacyAtmListDtos');
  }

  /** POST /api/atmController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/atmController/setFilterToActive', null);
  }

  /** POST /api/atmController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/atmController/setFilterToAll', null);
  }

  /** POST /api/atmController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/atmController/setFilterToInactive', null);
  }

  /** POST /api/atmController/toggleAtmStatus */
  toggleAtmStatus(): Observable<void> {
    return this.http.post<void>('/api/atmController/toggleAtmStatus', null);
  }
}
