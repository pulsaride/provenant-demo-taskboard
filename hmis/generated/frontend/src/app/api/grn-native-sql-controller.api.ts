// Typed client of the REST endpoints that replace the JSF backing bean `grnNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GrnNativeSqlControllerHeaderView, GrnNativeSqlControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class GrnNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/grnNativeSqlController/header */
  getHeader(): Observable<GrnNativeSqlControllerHeaderView> {
    return this.http.get<GrnNativeSqlControllerHeaderView>('/api/grnNativeSqlController/header');
  }

  /** GET /api/grnNativeSqlController/items */
  getItems(): Observable<GrnNativeSqlControllerItemsView[]> {
    return this.http.get<GrnNativeSqlControllerItemsView[]>('/api/grnNativeSqlController/items');
  }

  /** POST /api/grnNativeSqlController/navigateBack */
  navigateBack(): Observable<void> {
    return this.http.post<void>('/api/grnNativeSqlController/navigateBack', null);
  }

  /** POST /api/grnNativeSqlController/navigateToManageBill */
  navigateToManageBill(): Observable<void> {
    return this.http.post<void>('/api/grnNativeSqlController/navigateToManageBill', null);
  }
}
