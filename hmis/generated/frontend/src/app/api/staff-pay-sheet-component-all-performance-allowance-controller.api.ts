// Typed client of the REST endpoints that replace the JSF backing bean `staffPaySheetComponentAllPerformanceAllowanceController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StaffPaySheetComponentAllPerformanceAllowanceControllerPaysheetComponentView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffPaySheetComponentAllPerformanceAllowanceControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffPaySheetComponentAllPerformanceAllowanceController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffPaySheetComponentAllPerformanceAllowanceController/fromDate');
  }

  /** GET /api/staffPaySheetComponentAllPerformanceAllowanceController/paysheetComponent */
  getPaysheetComponent(): Observable<StaffPaySheetComponentAllPerformanceAllowanceControllerPaysheetComponentView> {
    return this.http.get<StaffPaySheetComponentAllPerformanceAllowanceControllerPaysheetComponentView>('/api/staffPaySheetComponentAllPerformanceAllowanceController/paysheetComponent');
  }

  /** GET /api/staffPaySheetComponentAllPerformanceAllowanceController/staffPaySheetComponentValue */
  getStaffPaySheetComponentValue(): Observable<number> {
    return this.http.get<number>('/api/staffPaySheetComponentAllPerformanceAllowanceController/staffPaySheetComponentValue');
  }

  /** GET /api/staffPaySheetComponentAllPerformanceAllowanceController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffPaySheetComponentAllPerformanceAllowanceController/toDate');
  }
}
