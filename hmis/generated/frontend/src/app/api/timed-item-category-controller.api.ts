// Typed client of the REST endpoints that replace the JSF backing bean `timedItemCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TimedItemCategoryControllerDeleteRequest, TimedItemCategoryControllerPrepareAddRequest, TimedItemCategoryControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TimedItemCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/timedItemCategoryController/delete */
  delete(body: TimedItemCategoryControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/timedItemCategoryController/delete', body);
  }

  /** GET /api/timedItemCategoryController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/timedItemCategoryController/items');
  }

  /** POST /api/timedItemCategoryController/prepareAdd */
  prepareAdd(body: TimedItemCategoryControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/timedItemCategoryController/prepareAdd', body);
  }

  /** POST /api/timedItemCategoryController/saveSelected */
  saveSelected(body: TimedItemCategoryControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/timedItemCategoryController/saveSelected', body);
  }
}
