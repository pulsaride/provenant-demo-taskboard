// Typed client of the REST endpoints that replace the JSF backing bean `staffPaySheetComponentAllController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffPaySheetComponentAllControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffPaySheetComponentAllController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffPaySheetComponentAllController/fromDate');
  }

  /** GET /api/staffPaySheetComponentAllController/staffPaySheetComponentValue */
  getStaffPaySheetComponentValue(): Observable<number> {
    return this.http.get<number>('/api/staffPaySheetComponentAllController/staffPaySheetComponentValue');
  }

  /** GET /api/staffPaySheetComponentAllController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffPaySheetComponentAllController/toDate');
  }
}
