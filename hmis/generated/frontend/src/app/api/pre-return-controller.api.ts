// Typed client of the REST endpoints that replace the JSF backing bean `preReturnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PreReturnControllerBillView, PreReturnControllerReturnBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PreReturnControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/preReturnController/bill */
  getBill(): Observable<PreReturnControllerBillView> {
    return this.http.get<PreReturnControllerBillView>('/api/preReturnController/bill');
  }

  /** GET /api/preReturnController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/preReturnController/comment');
  }

  /** POST /api/preReturnController/navigateToReturnRetailSaleItemsOnly */
  navigateToReturnRetailSaleItemsOnly(): Observable<void> {
    return this.http.post<void>('/api/preReturnController/navigateToReturnRetailSaleItemsOnly', null);
  }

  /** GET /api/preReturnController/returnBill */
  getReturnBill(): Observable<PreReturnControllerReturnBillView> {
    return this.http.get<PreReturnControllerReturnBillView>('/api/preReturnController/returnBill');
  }
}
