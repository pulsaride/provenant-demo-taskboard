// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyReturnFromWardReceiveController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyReturnFromWardReceiveControllerPendingReturnBillsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyReturnFromWardReceiveControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyReturnFromWardReceiveController/completed */
  getCompleted(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyReturnFromWardReceiveController/completed');
  }

  /** POST /api/pharmacyReturnFromWardReceiveController/navigateToPendingList */
  navigateToPendingList(): Observable<void> {
    return this.http.post<void>('/api/pharmacyReturnFromWardReceiveController/navigateToPendingList', null);
  }

  /** POST /api/pharmacyReturnFromWardReceiveController/navigateToReceive */
  navigateToReceive(): Observable<void> {
    return this.http.post<void>('/api/pharmacyReturnFromWardReceiveController/navigateToReceive', null);
  }

  /** GET /api/pharmacyReturnFromWardReceiveController/pendingReturnBills */
  getPendingReturnBills(): Observable<PharmacyReturnFromWardReceiveControllerPendingReturnBillsView[]> {
    return this.http.get<PharmacyReturnFromWardReceiveControllerPendingReturnBillsView[]>('/api/pharmacyReturnFromWardReceiveController/pendingReturnBills');
  }
}
