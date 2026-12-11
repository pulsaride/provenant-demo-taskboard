// Typed client of the REST endpoints that replace the JSF backing bean `channelBookingUserPerformanceController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChannelBookingUserPerformanceControllerClearRequest, ChannelBookingUserPerformanceControllerProcessReportRequest, ChannelBookingUserPerformanceControllerUserPerformanceListView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ChannelBookingUserPerformanceControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/channelBookingUserPerformanceController/clear */
  clear(body: ChannelBookingUserPerformanceControllerClearRequest): Observable<void> {
    return this.http.post<void>('/api/channelBookingUserPerformanceController/clear', body);
  }

  /** GET /api/channelBookingUserPerformanceController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/channelBookingUserPerformanceController/fromDate');
  }

  /** POST /api/channelBookingUserPerformanceController/processReport */
  processReport(body: ChannelBookingUserPerformanceControllerProcessReportRequest): Observable<void> {
    return this.http.post<void>('/api/channelBookingUserPerformanceController/processReport', body);
  }

  /** GET /api/channelBookingUserPerformanceController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/channelBookingUserPerformanceController/toDate');
  }

  /** GET /api/channelBookingUserPerformanceController/userPerformanceList */
  getUserPerformanceList(): Observable<ChannelBookingUserPerformanceControllerUserPerformanceListView[]> {
    return this.http.get<ChannelBookingUserPerformanceControllerUserPerformanceListView[]>('/api/channelBookingUserPerformanceController/userPerformanceList');
  }
}
