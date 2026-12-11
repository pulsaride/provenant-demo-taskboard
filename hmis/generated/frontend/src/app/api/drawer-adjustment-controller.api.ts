// Typed client of the REST endpoints that replace the JSF backing bean `drawerAdjustmentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DrawerAdjustmentControllerSubmitAdjustmentRequestRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DrawerAdjustmentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/drawerAdjustmentController/adjustmentDelta */
  getAdjustmentDelta(): Observable<number> {
    return this.http.get<number>('/api/drawerAdjustmentController/adjustmentDelta');
  }

  /** POST /api/drawerAdjustmentController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/drawerAdjustmentController/makeNull', null);
  }

  /** POST /api/drawerAdjustmentController/navigateToAdminAdjustment */
  navigateToAdminAdjustment(): Observable<void> {
    return this.http.post<void>('/api/drawerAdjustmentController/navigateToAdminAdjustment', null);
  }

  /** POST /api/drawerAdjustmentController/navigateToRequestAdjustment */
  navigateToRequestAdjustment(): Observable<void> {
    return this.http.post<void>('/api/drawerAdjustmentController/navigateToRequestAdjustment', null);
  }

  /** GET /api/drawerAdjustmentController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/drawerAdjustmentController/paymentMethod');
  }

  /** GET /api/drawerAdjustmentController/reason */
  getReason(): Observable<string> {
    return this.http.get<string>('/api/drawerAdjustmentController/reason');
  }

  /** POST /api/drawerAdjustmentController/submitAdjustmentRequest */
  submitAdjustmentRequest(body: DrawerAdjustmentControllerSubmitAdjustmentRequestRequest): Observable<void> {
    return this.http.post<void>('/api/drawerAdjustmentController/submitAdjustmentRequest', body);
  }
}
