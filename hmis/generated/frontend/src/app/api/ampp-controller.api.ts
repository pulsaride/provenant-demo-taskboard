// Typed client of the REST endpoints that replace the JSF backing bean `amppController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AmppControllerAmppAuditEventsView, AmppControllerPharmacyAmppListDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AmppControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/amppController/amppAuditEvents */
  getAmppAuditEvents(): Observable<AmppControllerAmppAuditEventsView[]> {
    return this.http.get<AmppControllerAmppAuditEventsView[]>('/api/amppController/amppAuditEvents');
  }

  /** GET /api/amppController/pharmacyAmppListDtos */
  getPharmacyAmppListDtos(): Observable<AmppControllerPharmacyAmppListDtosView[]> {
    return this.http.get<AmppControllerPharmacyAmppListDtosView[]>('/api/amppController/pharmacyAmppListDtos');
  }

  /** POST /api/amppController/refreshAuditEvents */
  refreshAuditEvents(): Observable<void> {
    return this.http.post<void>('/api/amppController/refreshAuditEvents', null);
  }

  /** POST /api/amppController/setFilterToActive */
  setFilterToActive(): Observable<void> {
    return this.http.post<void>('/api/amppController/setFilterToActive', null);
  }

  /** POST /api/amppController/setFilterToAll */
  setFilterToAll(): Observable<void> {
    return this.http.post<void>('/api/amppController/setFilterToAll', null);
  }

  /** POST /api/amppController/setFilterToInactive */
  setFilterToInactive(): Observable<void> {
    return this.http.post<void>('/api/amppController/setFilterToInactive', null);
  }

  /** POST /api/amppController/toggleAmppStatus */
  toggleAmppStatus(): Observable<void> {
    return this.http.post<void>('/api/amppController/toggleAmppStatus', null);
  }
}
