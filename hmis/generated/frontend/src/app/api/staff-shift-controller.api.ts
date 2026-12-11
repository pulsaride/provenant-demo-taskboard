// Typed client of the REST endpoints that replace the JSF backing bean `staffShiftController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StaffShiftControllerCreateStaffShiftTablebyCreatedDateRequest, StaffShiftControllerCreateStaffShiftTablebyShiftDateRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffShiftControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/staffShiftController/createStaffShiftTablebyCreatedDate */
  createStaffShiftTablebyCreatedDate(body: StaffShiftControllerCreateStaffShiftTablebyCreatedDateRequest): Observable<void> {
    return this.http.post<void>('/api/staffShiftController/createStaffShiftTablebyCreatedDate', body);
  }

  /** POST /api/staffShiftController/createStaffShiftTablebyShiftDate */
  createStaffShiftTablebyShiftDate(body: StaffShiftControllerCreateStaffShiftTablebyShiftDateRequest): Observable<void> {
    return this.http.post<void>('/api/staffShiftController/createStaffShiftTablebyShiftDate', body);
  }

  /** GET /api/staffShiftController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffShiftController/fromDate');
  }

  /** POST /api/staffShiftController/navigateToShiftTableFingerPrint */
  navigateToShiftTableFingerPrint(): Observable<void> {
    return this.http.post<void>('/api/staffShiftController/navigateToShiftTableFingerPrint', null);
  }

  /** POST /api/staffShiftController/selectRosterListener */
  selectRosterListener(): Observable<void> {
    return this.http.post<void>('/api/staffShiftController/selectRosterListener', null);
  }

  /** GET /api/staffShiftController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffShiftController/toDate');
  }

  /** POST /api/staffShiftController/updateStaffShiftStartTimeAndEndTime */
  updateStaffShiftStartTimeAndEndTime(): Observable<void> {
    return this.http.post<void>('/api/staffShiftController/updateStaffShiftStartTimeAndEndTime', null);
  }

  /** POST /api/staffShiftController/updateStaffShiftWithoutRoster */
  updateStaffShiftWithoutRoster(): Observable<void> {
    return this.http.post<void>('/api/staffShiftController/updateStaffShiftWithoutRoster', null);
  }
}
