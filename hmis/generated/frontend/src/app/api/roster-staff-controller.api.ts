// Typed client of the REST endpoints that replace the JSF backing bean `rosterStaffController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RosterStaffControllerAddRequest, RosterStaffControllerCreateStaffRequest, RosterStaffControllerRemoveRequest, RosterStaffControllerStaffListView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RosterStaffControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/rosterStaffController/add */
  add(body: RosterStaffControllerAddRequest): Observable<void> {
    return this.http.post<void>('/api/rosterStaffController/add', body);
  }

  /** POST /api/rosterStaffController/createStaff */
  createStaff(body: RosterStaffControllerCreateStaffRequest): Observable<void> {
    return this.http.post<void>('/api/rosterStaffController/createStaff', body);
  }

  /** POST /api/rosterStaffController/remove */
  remove(body: RosterStaffControllerRemoveRequest): Observable<void> {
    return this.http.post<void>('/api/rosterStaffController/remove', body);
  }

  /** GET /api/rosterStaffController/staffList */
  getStaffList(): Observable<RosterStaffControllerStaffListView[]> {
    return this.http.get<RosterStaffControllerStaffListView[]>('/api/rosterStaffController/staffList');
  }
}
