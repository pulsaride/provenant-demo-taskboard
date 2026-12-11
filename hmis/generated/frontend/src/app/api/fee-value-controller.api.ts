// Typed client of the REST endpoints that replace the JSF backing bean `feeValueController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FeeValueControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class FeeValueControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/feeValueController/fillItems */
  fillItems(): Observable<void> {
    return this.http.post<void>('/api/feeValueController/fillItems', null);
  }

  /** GET /api/feeValueController/items */
  getItems(): Observable<FeeValueControllerItemsView[]> {
    return this.http.get<FeeValueControllerItemsView[]>('/api/feeValueController/items');
  }
}
