// Typed client of the REST endpoints that replace the JSF backing bean `roomOccupancyController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RoomOccupancyControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/roomOccupancyController/createPatientRoom */
  createPatientRoom(): Observable<void> {
    return this.http.post<void>('/api/roomOccupancyController/createPatientRoom', null);
  }

  /** POST /api/roomOccupancyController/createPatientRoomAll */
  createPatientRoomAll(): Observable<void> {
    return this.http.post<void>('/api/roomOccupancyController/createPatientRoomAll', null);
  }

  /** POST /api/roomOccupancyController/createPatientRoomVacant */
  createPatientRoomVacant(): Observable<void> {
    return this.http.post<void>('/api/roomOccupancyController/createPatientRoomVacant', null);
  }
}
