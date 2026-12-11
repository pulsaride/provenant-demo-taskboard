// Typed client of the REST endpoints that replace the JSF backing bean `storeAdjustmentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreAdjustmentControllerSelectedItemStockView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreAdjustmentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeAdjustmentController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/storeAdjustmentController/comment');
  }

  /** POST /api/storeAdjustmentController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/storeAdjustmentController/makeNull', null);
  }

  /** GET /api/storeAdjustmentController/pr */
  getPr(): Observable<number> {
    return this.http.get<number>('/api/storeAdjustmentController/pr');
  }

  /** GET /api/storeAdjustmentController/qty */
  getQty(): Observable<number> {
    return this.http.get<number>('/api/storeAdjustmentController/qty');
  }

  /** GET /api/storeAdjustmentController/rsr */
  getRsr(): Observable<number> {
    return this.http.get<number>('/api/storeAdjustmentController/rsr');
  }

  /** GET /api/storeAdjustmentController/selectedItemStock */
  getSelectedItemStock(): Observable<StoreAdjustmentControllerSelectedItemStockView[]> {
    return this.http.get<StoreAdjustmentControllerSelectedItemStockView[]>('/api/storeAdjustmentController/selectedItemStock');
  }
}
