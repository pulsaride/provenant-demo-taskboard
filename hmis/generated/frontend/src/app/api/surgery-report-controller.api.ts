// Typed client of the REST endpoints that replace the JSF backing bean `surgeryReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SurgeryReportControllerReportListView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SurgeryReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/surgeryReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/surgeryReportController/fromDate');
  }

  /** GET /api/surgeryReportController/fromYearDate */
  getFromYearDate(): Observable<string> {
    return this.http.get<string>('/api/surgeryReportController/fromYearDate');
  }

  /** GET /api/surgeryReportController/otRoomBarChartImage */
  getOtRoomBarChartImage(): Observable<string> {
    return this.http.get<string>('/api/surgeryReportController/otRoomBarChartImage');
  }

  /** GET /api/surgeryReportController/otRoomBarChartModel */
  getOtRoomBarChartModel(): Observable<string> {
    return this.http.get<string>('/api/surgeryReportController/otRoomBarChartModel');
  }

  /** GET /api/surgeryReportController/otRoomChartType */
  getOtRoomChartType(): Observable<string> {
    return this.http.get<string>('/api/surgeryReportController/otRoomChartType');
  }

  /** GET /api/surgeryReportController/otRoomGrandTotal */
  getOtRoomGrandTotal(): Observable<number> {
    return this.http.get<number>('/api/surgeryReportController/otRoomGrandTotal');
  }

  /** GET /api/surgeryReportController/otRoomLineChartImage */
  getOtRoomLineChartImage(): Observable<string> {
    return this.http.get<string>('/api/surgeryReportController/otRoomLineChartImage');
  }

  /** GET /api/surgeryReportController/otRoomLineChartModel */
  getOtRoomLineChartModel(): Observable<string> {
    return this.http.get<string>('/api/surgeryReportController/otRoomLineChartModel');
  }

  /** GET /api/surgeryReportController/reportList */
  getReportList(): Observable<SurgeryReportControllerReportListView[]> {
    return this.http.get<SurgeryReportControllerReportListView[]>('/api/surgeryReportController/reportList');
  }

  /** GET /api/surgeryReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/surgeryReportController/toDate');
  }

  /** GET /api/surgeryReportController/toYearDate */
  getToYearDate(): Observable<string> {
    return this.http.get<string>('/api/surgeryReportController/toYearDate');
  }
}
