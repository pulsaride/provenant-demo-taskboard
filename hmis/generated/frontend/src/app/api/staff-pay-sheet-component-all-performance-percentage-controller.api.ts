// Typed client of the REST endpoints that replace the JSF backing bean `staffPaySheetComponentAllPerformancePercentageController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StaffPaySheetComponentAllPerformancePercentageControllerPaysheetComponentView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StaffPaySheetComponentAllPerformancePercentageControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/staffPaySheetComponentAllPerformancePercentageController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/staffPaySheetComponentAllPerformancePercentageController/fromDate');
  }

  /** GET /api/staffPaySheetComponentAllPerformancePercentageController/paysheetComponent */
  getPaysheetComponent(): Observable<StaffPaySheetComponentAllPerformancePercentageControllerPaysheetComponentView> {
    return this.http.get<StaffPaySheetComponentAllPerformancePercentageControllerPaysheetComponentView>('/api/staffPaySheetComponentAllPerformancePercentageController/paysheetComponent');
  }

  /** GET /api/staffPaySheetComponentAllPerformancePercentageController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/staffPaySheetComponentAllPerformancePercentageController/toDate');
  }
}
