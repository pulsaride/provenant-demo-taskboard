// Typed client of the REST endpoints that replace the JSF backing bean `vmppController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VmppControllerPharmacyVmppListDtosView, VmppControllerVmppAuditEventsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class VmppControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/vmppController/fillVmppAuditEvents */
  fillVmppAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/vmppController/fillVmppAuditEvents', null);
  }

  /** GET /api/vmppController/pharmacyVmppListDtos */
  getPharmacyVmppListDtos(): Observable<VmppControllerPharmacyVmppListDtosView[]> {
    return this.http.get<VmppControllerPharmacyVmppListDtosView[]>('/api/vmppController/pharmacyVmppListDtos');
  }

  /** POST /api/vmppController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/vmppController/setFilterToActive', null);
  }

  /** POST /api/vmppController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/vmppController/setFilterToAll', null);
  }

  /** POST /api/vmppController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/vmppController/setFilterToInactive', null);
  }

  /** POST /api/vmppController/toggleVmppStatus */
  toggleVmppStatus(): Observable<void> {
    return this.http.post<void>('/api/vmppController/toggleVmppStatus', null);
  }

  /** GET /api/vmppController/vmppAuditEvents */
  getVmppAuditEvents(): Observable<VmppControllerVmppAuditEventsView[]> {
    return this.http.get<VmppControllerVmppAuditEventsView[]>('/api/vmppController/vmppAuditEvents');
  }
}
