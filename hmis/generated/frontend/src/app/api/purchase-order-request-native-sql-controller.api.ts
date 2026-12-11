// Typed client of the REST endpoints that replace the JSF backing bean `purchaseOrderRequestNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PurchaseOrderRequestNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/purchaseOrderRequestNativeSqlController/dealorItems */
  getDealorItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/purchaseOrderRequestNativeSqlController/dealorItems');
  }

  /** GET /api/purchaseOrderRequestNativeSqlController/emailRecipient */
  getEmailRecipient(): Observable<string> {
    return this.http.get<string>('/api/purchaseOrderRequestNativeSqlController/emailRecipient');
  }

  /** POST /api/purchaseOrderRequestNativeSqlController/navigateToCreateNewPurchaseOrder */
  navigateToCreateNewPurchaseOrder(): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderRequestNativeSqlController/navigateToCreateNewPurchaseOrder', null);
  }

  /** POST /api/purchaseOrderRequestNativeSqlController/navigateToUpdatePurchaseOrder */
  navigateToUpdatePurchaseOrder(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderRequestNativeSqlController/navigateToUpdatePurchaseOrder', null, { params: query(params) });
  }

  /** POST /api/purchaseOrderRequestNativeSqlController/sendPurchaseOrderEmail */
  sendPurchaseOrderEmail(body: string): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderRequestNativeSqlController/sendPurchaseOrderEmail', body);
  }
}
