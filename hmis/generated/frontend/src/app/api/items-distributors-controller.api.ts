// Typed client of the REST endpoints that replace the JSF backing bean `itemsDistributorsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ItemsDistributorsControllerItemsView, ItemsDistributorsControllerSearchKeywordView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ItemsDistributorsControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/itemsDistributorsController/items */
  getItems(): Observable<ItemsDistributorsControllerItemsView[]> {
    return this.http.get<ItemsDistributorsControllerItemsView[]>('/api/itemsDistributorsController/items');
  }

  /** GET /api/itemsDistributorsController/searchKeyword */
  getSearchKeyword(): Observable<ItemsDistributorsControllerSearchKeywordView> {
    return this.http.get<ItemsDistributorsControllerSearchKeywordView>('/api/itemsDistributorsController/searchKeyword');
  }
}
