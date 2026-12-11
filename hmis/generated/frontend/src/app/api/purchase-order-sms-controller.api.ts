// Typed client of the REST endpoints that replace the JSF backing bean `purchaseOrderSmsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PurchaseOrderSmsControllerSendSmsRequest } from './models';
import { query } from './query';
import { ConversationContext } from './conversation';

@Injectable({ providedIn: 'root' })
export class PurchaseOrderSmsControllerApi {
  private readonly http = inject(HttpClient);
  private readonly conversation = inject(ConversationContext);

  /** POST /api/purchaseOrderSmsController/sendSms */
  sendSms(body: PurchaseOrderSmsControllerSendSmsRequest): Observable<void> {
    return this.conversation.callView((headers) => this.http.post<void>('/api/purchaseOrderSmsController/sendSms', body, { headers, observe: 'response' }));
  }

  /** GET /api/purchaseOrderSmsController/supplierName */
  getSupplierName(): Observable<string> {
    return this.conversation.callView((headers) => this.http.get<string>('/api/purchaseOrderSmsController/supplierName', { headers, observe: 'response' }));
  }
}
