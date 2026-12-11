// Typed client of the REST endpoints that replace the JSF backing bean `storeItemsDistributorsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreItemsDistributorsControllerItemsView, StoreItemsDistributorsControllerSearchKeywordView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreItemsDistributorsControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeItemsDistributorsController/items */
  getItems(): Observable<StoreItemsDistributorsControllerItemsView[]> {
    return this.http.get<StoreItemsDistributorsControllerItemsView[]>('/api/storeItemsDistributorsController/items');
  }

  /** GET /api/storeItemsDistributorsController/searchKeyword */
  getSearchKeyword(): Observable<StoreItemsDistributorsControllerSearchKeywordView> {
    return this.http.get<StoreItemsDistributorsControllerSearchKeywordView>('/api/storeItemsDistributorsController/searchKeyword');
  }
}
