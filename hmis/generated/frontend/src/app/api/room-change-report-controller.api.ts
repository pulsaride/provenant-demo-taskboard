// Typed client of the REST endpoints that replace the JSF backing bean `roomChangeReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RoomChangeReportControllerRoomChangeReportDtoListView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RoomChangeReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/roomChangeReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/roomChangeReportController/fromDate');
  }

  /** GET /api/roomChangeReportController/roomChangeReportDtoList */
  getRoomChangeReportDtoList(): Observable<RoomChangeReportControllerRoomChangeReportDtoListView[]> {
    return this.http.get<RoomChangeReportControllerRoomChangeReportDtoListView[]>('/api/roomChangeReportController/roomChangeReportDtoList');
  }

  /** GET /api/roomChangeReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/roomChangeReportController/toDate');
  }
}
