// Typed client of the REST endpoints that replace the JSF backing bean `appointmentRefundController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppointmentRefundControllerOriginalBillToRefundView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AppointmentRefundControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/appointmentRefundController/originalBillToRefund */
  getOriginalBillToRefund(): Observable<AppointmentRefundControllerOriginalBillToRefundView> {
    return this.http.get<AppointmentRefundControllerOriginalBillToRefundView>('/api/appointmentRefundController/originalBillToRefund');
  }

  /** GET /api/appointmentRefundController/paymentMethods */
  getPaymentMethods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/appointmentRefundController/paymentMethods');
  }
}
