// Typed client of the REST endpoints that replace the JSF backing bean `vmpController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VmpControllerPharmacyVmpListDtosView, VmpControllerVmpAuditEventsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class VmpControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/vmpController/bulkText */
  getBulkText(): Observable<string> {
    return this.http.get<string>('/api/vmpController/bulkText');
  }

  /** POST /api/vmpController/cancel */
  cancel(): Observable<void> {
    return this.http.post<void>('/api/vmpController/cancel', null);
  }

  /** POST /api/vmpController/cleanceVMPs */
  cleanceVMPs(body: string): Observable<void> {
    return this.http.post<void>('/api/vmpController/cleanceVMPs', body);
  }

  /** POST /api/vmpController/delete */
  delete(): Observable<void> {
    return this.http.post<void>('/api/vmpController/delete', null);
  }

  /** POST /api/vmpController/edit */
  edit(): Observable<void> {
    return this.http.post<void>('/api/vmpController/edit', null);
  }

  /** POST /api/vmpController/fillVmpAuditEvents */
  fillVmpAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/vmpController/fillVmpAuditEvents', null);
  }

  /** POST /api/vmpController/navigateToListAllVmps */
  navigateToListAllVmps(): Observable<void> {
    return this.http.post<void>('/api/vmpController/navigateToListAllVmps', null);
  }

  /** GET /api/vmpController/pharmacyVmpListDtos */
  getPharmacyVmpListDtos(): Observable<VmpControllerPharmacyVmpListDtosView[]> {
    return this.http.get<VmpControllerPharmacyVmpListDtosView[]>('/api/vmpController/pharmacyVmpListDtos');
  }

  /** POST /api/vmpController/prepareAdd */
  prepareAdd(): Observable<void> {
    return this.http.post<void>('/api/vmpController/prepareAdd', null);
  }

  /** POST /api/vmpController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/vmpController/setFilterToActive', null);
  }

  /** POST /api/vmpController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/vmpController/setFilterToAll', null);
  }

  /** POST /api/vmpController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/vmpController/setFilterToInactive', null);
  }

  /** POST /api/vmpController/toggleVmpStatus */
  toggleVmpStatus(): Observable<void> {
    return this.http.post<void>('/api/vmpController/toggleVmpStatus', null);
  }

  /** GET /api/vmpController/vmpAuditEvents */
  getVmpAuditEvents(): Observable<VmpControllerVmpAuditEventsView[]> {
    return this.http.get<VmpControllerVmpAuditEventsView[]>('/api/vmpController/vmpAuditEvents');
  }
}
