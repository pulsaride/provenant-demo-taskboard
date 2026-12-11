// Typed client of the REST endpoints that replace the JSF backing bean `roomChangeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RoomChangeControllerCurrentPatientRoomView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RoomChangeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/roomChangeController/changeAt */
  getChangeAt(): Observable<string> {
    return this.http.get<string>('/api/roomChangeController/changeAt');
  }

  /** GET /api/roomChangeController/currentPatientRoom */
  getCurrentPatientRoom(): Observable<RoomChangeControllerCurrentPatientRoomView> {
    return this.http.get<RoomChangeControllerCurrentPatientRoomView>('/api/roomChangeController/currentPatientRoom');
  }

  /** POST /api/roomChangeController/navigateToAdmitRoomFromMenu */
  navigateToAdmitRoomFromMenu(): Observable<void> {
    return this.http.post<void>('/api/roomChangeController/navigateToAdmitRoomFromMenu', null);
  }

  /** POST /api/roomChangeController/recreate */
  recreate(): Observable<void> {
    return this.http.post<void>('/api/roomChangeController/recreate', null);
  }
}
