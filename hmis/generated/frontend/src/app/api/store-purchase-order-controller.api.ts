// Typed client of the REST endpoints that replace the JSF backing bean `storePurchaseOrderController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StorePurchaseOrderControllerAprovedBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StorePurchaseOrderControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storePurchaseOrderController/aprovedBill */
  getAprovedBill(): Observable<StorePurchaseOrderControllerAprovedBillView> {
    return this.http.get<StorePurchaseOrderControllerAprovedBillView>('/api/storePurchaseOrderController/aprovedBill');
  }

  /** POST /api/storePurchaseOrderController/navigateToPurchaseOrderApproval */
  navigateToPurchaseOrderApproval(): Observable<void> {
    return this.http.post<void>('/api/storePurchaseOrderController/navigateToPurchaseOrderApproval', null);
  }
}
