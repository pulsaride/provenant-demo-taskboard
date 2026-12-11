// Typed client of the REST endpoints that replace the JSF backing bean `purchaseOrderApprovingNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PurchaseOrderApprovingNativeSqlControllerRequestedBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PurchaseOrderApprovingNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/purchaseOrderApprovingNativeSqlController/emailRecipient */
  getEmailRecipient(): Observable<string> {
    return this.http.get<string>('/api/purchaseOrderApprovingNativeSqlController/emailRecipient');
  }

  /** POST /api/purchaseOrderApprovingNativeSqlController/navigateToPurchaseOrderApproval */
  navigateToPurchaseOrderApproval(params: { requestedBillId: number }): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderApprovingNativeSqlController/navigateToPurchaseOrderApproval', null, { params: query(params) });
  }

  /** GET /api/purchaseOrderApprovingNativeSqlController/requestedBill */
  getRequestedBill(): Observable<PurchaseOrderApprovingNativeSqlControllerRequestedBillView> {
    return this.http.get<PurchaseOrderApprovingNativeSqlControllerRequestedBillView>('/api/purchaseOrderApprovingNativeSqlController/requestedBill');
  }

  /** POST /api/purchaseOrderApprovingNativeSqlController/sendPurchaseOrderEmail */
  sendPurchaseOrderEmail(body: string): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderApprovingNativeSqlController/sendPurchaseOrderEmail', body);
  }
}
