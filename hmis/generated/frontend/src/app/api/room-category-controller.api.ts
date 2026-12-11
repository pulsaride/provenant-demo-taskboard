// Typed client of the REST endpoints that replace the JSF backing bean `roomCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RoomCategoryControllerDeleteRequest, RoomCategoryControllerPrepareAddRequest, RoomCategoryControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RoomCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/roomCategoryController/delete */
  delete(body: RoomCategoryControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/roomCategoryController/delete', body);
  }

  /** GET /api/roomCategoryController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/roomCategoryController/items');
  }

  /** POST /api/roomCategoryController/prepareAdd */
  prepareAdd(body: RoomCategoryControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/roomCategoryController/prepareAdd', body);
  }

  /** POST /api/roomCategoryController/saveSelected */
  saveSelected(body: RoomCategoryControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/roomCategoryController/saveSelected', body);
  }
}
