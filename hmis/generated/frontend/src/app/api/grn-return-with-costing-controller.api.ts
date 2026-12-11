// Typed client of the REST endpoints that replace the JSF backing bean `grnReturnWithCostingController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GrnReturnWithCostingControllerReturnBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class GrnReturnWithCostingControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/grnReturnWithCostingController/returnBill */
  getReturnBill(): Observable<GrnReturnWithCostingControllerReturnBillView> {
    return this.http.get<GrnReturnWithCostingControllerReturnBillView>('/api/grnReturnWithCostingController/returnBill');
  }
}
