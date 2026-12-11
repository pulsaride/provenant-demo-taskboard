// Typed client of the REST endpoints that replace the JSF backing bean `assetCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AssetCategoryControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AssetCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/assetCategoryController/destroy */
  destroy(): Observable<void> {
    return this.http.post<void>('/api/assetCategoryController/destroy', null);
  }

  /** GET /api/assetCategoryController/items */
  getItems(): Observable<AssetCategoryControllerItemsView[]> {
    return this.http.get<AssetCategoryControllerItemsView[]>('/api/assetCategoryController/items');
  }
}
