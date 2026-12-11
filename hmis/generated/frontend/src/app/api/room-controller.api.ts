// Typed client of the REST endpoints that replace the JSF backing bean `roomController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RoomControllerDeleteRequest, RoomControllerPrepareAddRequest, RoomControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RoomControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/roomController/delete */
  delete(body: RoomControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/roomController/delete', body);
  }

  /** POST /api/roomController/prepareAdd */
  prepareAdd(body: RoomControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/roomController/prepareAdd', body);
  }

  /** POST /api/roomController/saveSelected */
  saveSelected(body: RoomControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/roomController/saveSelected', body);
  }
}
