// Typed client of the REST endpoints that replace the JSF backing bean `purchaseOrderNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PurchaseOrderNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/purchaseOrderNativeSqlController/navigateToCancelPo */
  navigateToCancelPo(): Observable<void> {
    return this.http.post<void>('/api/purchaseOrderNativeSqlController/navigateToCancelPo', null);
  }
}
