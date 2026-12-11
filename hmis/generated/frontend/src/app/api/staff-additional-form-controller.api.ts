// Typed client of the REST endpoints that replace the JSF backing bean `staffAdditionalFormController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffAdditionalFormControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffAdditionalFormController/date */
  getDate(): Observable<string> {
    return this.http.get<string>('/api/staffAdditionalFormController/date');
  }

  /** GET /api/staffAdditionalFormController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffAdditionalFormController/fromDate');
  }

  /** POST /api/staffAdditionalFormController/navigateToExtraShift */
  navigateToExtraShift(): Observable<void> {
    return this.http.post<void>('/api/staffAdditionalFormController/navigateToExtraShift', null);
  }

  /** POST /api/staffAdditionalFormController/navigateToExtraShiftDayOff */
  navigateToExtraShiftDayOff(): Observable<void> {
    return this.http.post<void>('/api/staffAdditionalFormController/navigateToExtraShiftDayOff', null);
  }

  /** POST /api/staffAdditionalFormController/navigateToExtraTime */
  navigateToExtraTime(): Observable<void> {
    return this.http.post<void>('/api/staffAdditionalFormController/navigateToExtraTime', null);
  }

  /** GET /api/staffAdditionalFormController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffAdditionalFormController/toDate');
  }
}
