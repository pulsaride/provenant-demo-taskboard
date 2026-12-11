// Typed client of the REST endpoints that replace the JSF backing bean `inwardMemberShipDiscount`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardMemberShipDiscountApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardMemberShipDiscount/currentPaymentMethod */
  getCurrentPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardMemberShipDiscount/currentPaymentMethod');
  }
}
