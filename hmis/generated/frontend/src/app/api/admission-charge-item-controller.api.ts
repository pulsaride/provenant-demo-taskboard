// Typed client of the REST endpoints that replace the JSF backing bean `admissionChargeItemController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AdmissionChargeItemControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/admissionChargeItemController/filterPaymentMethod */
  getFilterPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/admissionChargeItemController/filterPaymentMethod');
  }

  /** POST /api/admissionChargeItemController/navigateToManageAdmissionCharges */
  navigateToManageAdmissionCharges(): Observable<void> {
    return this.http.post<void>('/api/admissionChargeItemController/navigateToManageAdmissionCharges', null);
  }
}
