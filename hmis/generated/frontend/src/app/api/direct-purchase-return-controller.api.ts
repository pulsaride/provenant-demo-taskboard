// Typed client of the REST endpoints that replace the JSF backing bean `directPurchaseReturnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DirectPurchaseReturnControllerReturnBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DirectPurchaseReturnControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/directPurchaseReturnController/returnBill */
  getReturnBill(): Observable<DirectPurchaseReturnControllerReturnBillView> {
    return this.http.get<DirectPurchaseReturnControllerReturnBillView>('/api/directPurchaseReturnController/returnBill');
  }
}
