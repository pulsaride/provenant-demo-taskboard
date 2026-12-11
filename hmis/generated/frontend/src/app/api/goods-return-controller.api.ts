// Typed client of the REST endpoints that replace the JSF backing bean `goodsReturnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GoodsReturnControllerBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class GoodsReturnControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/goodsReturnController/bill */
  getBill(): Observable<GoodsReturnControllerBillView> {
    return this.http.get<GoodsReturnControllerBillView>('/api/goodsReturnController/bill');
  }
}
