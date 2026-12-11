// Typed client of the REST endpoints that replace the JSF backing bean `vtmController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VtmControllerItemsView, VtmControllerPharmacyVtmListDtosView, VtmControllerVtmAuditEventsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class VtmControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/vtmController/bulkText */
  getBulkText(): Observable<string> {
    return this.http.get<string>('/api/vtmController/bulkText');
  }

  /** POST /api/vtmController/cleanceVTMs */
  cleanceVTMs(body: string): Observable<void> {
    return this.http.post<void>('/api/vtmController/cleanceVTMs', body);
  }

  /** POST /api/vtmController/fillVtmAuditEvents */
  fillVtmAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/vtmController/fillVtmAuditEvents', null);
  }

  /** GET /api/vtmController/items */
  getItems(): Observable<VtmControllerItemsView[]> {
    return this.http.get<VtmControllerItemsView[]>('/api/vtmController/items');
  }

  /** POST /api/vtmController/navigateToListAllVtms */
  navigateToListAllVtms(): Observable<void> {
    return this.http.post<void>('/api/vtmController/navigateToListAllVtms', null);
  }

  /** GET /api/vtmController/pharmacyVtmListDtos */
  getPharmacyVtmListDtos(): Observable<VtmControllerPharmacyVtmListDtosView[]> {
    return this.http.get<VtmControllerPharmacyVtmListDtosView[]>('/api/vtmController/pharmacyVtmListDtos');
  }

  /** POST /api/vtmController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/vtmController/setFilterToActive', null);
  }

  /** POST /api/vtmController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/vtmController/setFilterToAll', null);
  }

  /** POST /api/vtmController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/vtmController/setFilterToInactive', null);
  }

  /** POST /api/vtmController/toggleVtmStatus */
  toggleVtmStatus(): Observable<void> {
    return this.http.post<void>('/api/vtmController/toggleVtmStatus', null);
  }

  /** GET /api/vtmController/vtmAuditEvents */
  getVtmAuditEvents(): Observable<VtmControllerVtmAuditEventsView[]> {
    return this.http.get<VtmControllerVtmAuditEventsView[]>('/api/vtmController/vtmAuditEvents');
  }
}
