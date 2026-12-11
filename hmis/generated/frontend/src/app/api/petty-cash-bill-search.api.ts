// Typed client of the REST endpoints that replace the JSF backing bean `pettyCashBillSearch`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PettyCashBillSearchBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PettyCashBillSearchApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pettyCashBillSearch/bill */
  getBill(): Observable<PettyCashBillSearchBillView> {
    return this.http.get<PettyCashBillSearchBillView>('/api/pettyCashBillSearch/bill');
  }

  /** POST /api/pettyCashBillSearch/navigateToPettyCashCancel */
  navigateToPettyCashCancel(): Observable<void> {
    return this.http.post<void>('/api/pettyCashBillSearch/navigateToPettyCashCancel', null);
  }

  /** POST /api/pettyCashBillSearch/sendToApprovePettyCashBillCancellation */
  sendToApprovePettyCashBillCancellation(): Observable<void> {
    return this.http.post<void>('/api/pettyCashBillSearch/sendToApprovePettyCashBillCancellation', null);
  }
}
