// Typed client of the REST endpoints that replace the JSF backing bean `kitchenController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { KitchenControllerDeleteRequest, KitchenControllerPrepareAddRequest, KitchenControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class KitchenControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/kitchenController/delete */
  delete(body: KitchenControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/kitchenController/delete', body);
  }

  /** GET /api/kitchenController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/kitchenController/items');
  }

  /** POST /api/kitchenController/prepareAdd */
  prepareAdd(body: KitchenControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/kitchenController/prepareAdd', body);
  }

  /** POST /api/kitchenController/saveSelected */
  saveSelected(body: KitchenControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/kitchenController/saveSelected', body);
  }
}
