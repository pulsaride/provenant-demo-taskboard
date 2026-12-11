// Typed client of the REST endpoints that replace the JSF backing bean `storeTransferReceiveController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreTransferReceiveControllerReceivedBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreTransferReceiveControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeTransferReceiveController/receivedBill */
  getReceivedBill(): Observable<StoreTransferReceiveControllerReceivedBillView> {
    return this.http.get<StoreTransferReceiveControllerReceivedBillView>('/api/storeTransferReceiveController/receivedBill');
  }
}
