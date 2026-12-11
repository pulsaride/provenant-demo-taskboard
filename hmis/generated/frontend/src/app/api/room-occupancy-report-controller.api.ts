// Typed client of the REST endpoints that replace the JSF backing bean `roomOccupancyReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RoomOccupancyReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/roomOccupancyReportController/appliedFiltersSummary */
  getAppliedFiltersSummary(): Observable<string> {
    return this.http.get<string>('/api/roomOccupancyReportController/appliedFiltersSummary');
  }

  /** GET /api/roomOccupancyReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/roomOccupancyReportController/fromDate');
  }

  /** GET /api/roomOccupancyReportController/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/roomOccupancyReportController/reportType');
  }

  /** GET /api/roomOccupancyReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/roomOccupancyReportController/toDate');
  }
}
