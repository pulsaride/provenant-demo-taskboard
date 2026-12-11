// Typed client of the REST endpoints that replace the JSF backing bean `purchaseOrderRequestController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PurchaseOrderRequestControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/purchaseOrderRequestController/dealorItems */
  getDealorItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/purchaseOrderRequestController/dealorItems');
  }

  /** GET /api/purchaseOrderRequestController/emailRecipient */
  getEmailRecipient(): Observable<string> {
    return this.http.get<string>('/api/purchaseOrderRequestController/emailRecipient');
  }

  /** POST /api/purchaseOrderRequestController/navigateToCreateNewPurchaseOrder */
  navigateToCreateNewPurchaseOrder(): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderRequestController/navigateToCreateNewPurchaseOrder', null);
  }

  /** POST /api/purchaseOrderRequestController/sendPurchaseOrderEmail */
  sendPurchaseOrderEmail(body: string): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderRequestController/sendPurchaseOrderEmail', body);
  }
}
