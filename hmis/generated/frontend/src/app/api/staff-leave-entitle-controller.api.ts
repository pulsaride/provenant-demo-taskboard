// Typed client of the REST endpoints that replace the JSF backing bean `staffLeaveEntitleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LeaveType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffLeaveEntitleControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffLeaveEntitleController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffLeaveEntitleController/fromDate');
  }

  /** GET /api/staffLeaveEntitleController/leaveEntitle */
  getLeaveEntitle(): Observable<number> {
    return this.http.get<number>('/api/staffLeaveEntitleController/leaveEntitle');
  }

  /** GET /api/staffLeaveEntitleController/leaveType */
  getLeaveType(): Observable<LeaveType> {
    return this.http.get<LeaveType>('/api/staffLeaveEntitleController/leaveType');
  }

  /** GET /api/staffLeaveEntitleController/leaved */
  getLeaved(): Observable<number> {
    return this.http.get<number>('/api/staffLeaveEntitleController/leaved');
  }

  /** GET /api/staffLeaveEntitleController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffLeaveEntitleController/toDate');
  }
}
