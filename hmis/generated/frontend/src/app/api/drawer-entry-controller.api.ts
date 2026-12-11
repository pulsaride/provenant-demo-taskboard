// Typed client of the REST endpoints that replace the JSF backing bean `drawerEntryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DrawerEntryControllerListMyDrawerHistoryRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DrawerEntryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/drawerEntryController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/drawerEntryController/fromDate');
  }

  /** POST /api/drawerEntryController/listMyDrawerHistory */
  listMyDrawerHistory(body: DrawerEntryControllerListMyDrawerHistoryRequest): Observable<void> {
    return this.http.post<void>('/api/drawerEntryController/listMyDrawerHistory', body);
  }

  /** POST /api/drawerEntryController/navigateToCashierDrawerEntry */
  navigateToCashierDrawerEntry(): Observable<void> {
    return this.http.post<void>('/api/drawerEntryController/navigateToCashierDrawerEntry', null);
  }

  /** POST /api/drawerEntryController/navigateToMyDrawerEntry */
  navigateToMyDrawerEntry(): Observable<void> {
    return this.http.post<void>('/api/drawerEntryController/navigateToMyDrawerEntry', null);
  }

  /** GET /api/drawerEntryController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/drawerEntryController/paymentMethod');
  }

  /** GET /api/drawerEntryController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/drawerEntryController/toDate');
  }
}
