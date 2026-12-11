// Typed client of the REST endpoints that replace the JSF backing bean `staffLeaveApplicationFormController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LeaveType, StaffLeaveApplicationFormControllerCreateStaffleaveTableRequest, StaffLeaveApplicationFormControllerCreateStaffleaveTablebyLeaveDateRequest, StaffLeaveApplicationFormControllerStaffShiftsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffLeaveApplicationFormControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/staffLeaveApplicationFormController/createStaffleaveTable */
  createStaffleaveTable(body: StaffLeaveApplicationFormControllerCreateStaffleaveTableRequest): Observable<void> {
    return this.http.post<void>('/api/staffLeaveApplicationFormController/createStaffleaveTable', body);
  }

  /** POST /api/staffLeaveApplicationFormController/createStaffleaveTablebyLeaveDate */
  createStaffleaveTablebyLeaveDate(body: StaffLeaveApplicationFormControllerCreateStaffleaveTablebyLeaveDateRequest): Observable<void> {
    return this.http.post<void>('/api/staffLeaveApplicationFormController/createStaffleaveTablebyLeaveDate', body);
  }

  /** GET /api/staffLeaveApplicationFormController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffLeaveApplicationFormController/fromDate');
  }

  /** GET /api/staffLeaveApplicationFormController/leaveEntitle */
  getLeaveEntitle(): Observable<number> {
    return this.http.get<number>('/api/staffLeaveApplicationFormController/leaveEntitle');
  }

  /** GET /api/staffLeaveApplicationFormController/leaveType */
  getLeaveType(): Observable<LeaveType> {
    return this.http.get<LeaveType>('/api/staffLeaveApplicationFormController/leaveType');
  }

  /** GET /api/staffLeaveApplicationFormController/leaved */
  getLeaved(): Observable<number> {
    return this.http.get<number>('/api/staffLeaveApplicationFormController/leaved');
  }

  /** GET /api/staffLeaveApplicationFormController/staffShifts */
  getStaffShifts(): Observable<StaffLeaveApplicationFormControllerStaffShiftsView[]> {
    return this.http.get<StaffLeaveApplicationFormControllerStaffShiftsView[]>('/api/staffLeaveApplicationFormController/staffShifts');
  }

  /** GET /api/staffLeaveApplicationFormController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffLeaveApplicationFormController/toDate');
  }

  /** GET /api/staffLeaveApplicationFormController/withOutretRierd */
  getWithOutretRierd(): Observable<boolean> {
    return this.http.get<boolean>('/api/staffLeaveApplicationFormController/withOutretRierd');
  }
}
