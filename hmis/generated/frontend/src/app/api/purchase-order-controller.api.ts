// Typed client of the REST endpoints that replace the JSF backing bean `purchaseOrderController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PurchaseOrderControllerRequestedBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PurchaseOrderControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/purchaseOrderController/emailRecipient */
  getEmailRecipient(): Observable<string> {
    return this.http.get<string>('/api/purchaseOrderController/emailRecipient');
  }

  /** POST /api/purchaseOrderController/navigateToPurchaseOrderApproval */
  navigateToPurchaseOrderApproval(): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderController/navigateToPurchaseOrderApproval', null);
  }

  /** GET /api/purchaseOrderController/requestedBill */
  getRequestedBill(): Observable<PurchaseOrderControllerRequestedBillView> {
    return this.http.get<PurchaseOrderControllerRequestedBillView>('/api/purchaseOrderController/requestedBill');
  }

  /** POST /api/purchaseOrderController/sendPurchaseOrderEmail */
  sendPurchaseOrderEmail(body: string): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderController/sendPurchaseOrderEmail', body);
  }
}
