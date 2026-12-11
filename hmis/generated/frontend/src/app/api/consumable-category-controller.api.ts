// Typed client of the REST endpoints that replace the JSF backing bean `consumableCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConsumableCategoryControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ConsumableCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/consumableCategoryController/destroy */
  destroy(): Observable<void> {
    return this.http.post<void>('/api/consumableCategoryController/destroy', null);
  }

  /** GET /api/consumableCategoryController/items */
  getItems(): Observable<ConsumableCategoryControllerItemsView[]> {
    return this.http.get<ConsumableCategoryControllerItemsView[]>('/api/consumableCategoryController/items');
  }
}
