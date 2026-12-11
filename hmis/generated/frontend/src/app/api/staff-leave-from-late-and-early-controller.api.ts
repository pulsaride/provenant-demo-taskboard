// Typed client of the REST endpoints that replace the JSF backing bean `staffLeaveFromLateAndEarlyController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LeaveType, StaffLeaveFromLateAndEarlyControllerReportKeyWordView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffLeaveFromLateAndEarlyControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffLeaveFromLateAndEarlyController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffLeaveFromLateAndEarlyController/fromDate');
  }

  /** GET /api/staffLeaveFromLateAndEarlyController/leaveEntitle */
  getLeaveEntitle(): Observable<number> {
    return this.http.get<number>('/api/staffLeaveFromLateAndEarlyController/leaveEntitle');
  }

  /** GET /api/staffLeaveFromLateAndEarlyController/leaveType */
  getLeaveType(): Observable<LeaveType> {
    return this.http.get<LeaveType>('/api/staffLeaveFromLateAndEarlyController/leaveType');
  }

  /** GET /api/staffLeaveFromLateAndEarlyController/leaved */
  getLeaved(): Observable<number> {
    return this.http.get<number>('/api/staffLeaveFromLateAndEarlyController/leaved');
  }

  /** GET /api/staffLeaveFromLateAndEarlyController/reportKeyWord */
  getReportKeyWord(): Observable<StaffLeaveFromLateAndEarlyControllerReportKeyWordView> {
    return this.http.get<StaffLeaveFromLateAndEarlyControllerReportKeyWordView>('/api/staffLeaveFromLateAndEarlyController/reportKeyWord');
  }

  /** GET /api/staffLeaveFromLateAndEarlyController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffLeaveFromLateAndEarlyController/toDate');
  }
}
