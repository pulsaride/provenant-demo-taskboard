// Typed client of the REST endpoints that replace the JSF backing bean `storePurchaseOrderRequestController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StorePurchaseOrderRequestControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storePurchaseOrderRequestController/navigateToUpdatePurchaseOrder */
  navigateToUpdatePurchaseOrder(): Observable<void> {
    return this.http.post<void>('/api/storePurchaseOrderRequestController/navigateToUpdatePurchaseOrder', null);
  }

  /** POST /api/storePurchaseOrderRequestController/recreate */
  recreate(): Observable<void> {
    return this.http.post<void>('/api/storePurchaseOrderRequestController/recreate', null);
  }
}
