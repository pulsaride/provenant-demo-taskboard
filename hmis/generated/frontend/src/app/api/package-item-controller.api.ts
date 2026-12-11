// Typed client of the REST endpoints that replace the JSF backing bean `packageItemController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PackageItemControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PackageItemControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/packageItemController/clearValus */
  clearValus(): Observable<void> {
    return this.http.post<void>('/api/packageItemController/clearValus', null);
  }

  /** GET /api/packageItemController/items */
  getItems(): Observable<PackageItemControllerItemsView[]> {
    return this.http.get<PackageItemControllerItemsView[]>('/api/packageItemController/items');
  }

  /** POST /api/packageItemController/navigateToPackageItemList */
  navigateToPackageItemList(): Observable<void> {
    return this.http.post<void>('/api/packageItemController/navigateToPackageItemList', null);
  }

  /** POST /api/packageItemController/prepareToAddNew */
  prepareToAddNew(): Observable<void> {
    return this.http.post<void>('/api/packageItemController/prepareToAddNew', null);
  }

  /** POST /api/packageItemController/removeFromPackage */
  removeFromPackage(): Observable<void> {
    return this.http.post<void>('/api/packageItemController/removeFromPackage', null);
  }
}
