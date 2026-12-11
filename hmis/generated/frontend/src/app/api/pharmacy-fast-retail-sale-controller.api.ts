// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyFastRetailSaleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyFastRetailSaleControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyFastRetailSaleController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacyFastRetailSaleController/balance');
  }

  /** GET /api/pharmacyFastRetailSaleController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacyFastRetailSaleController/cashPaid');
  }

  /** GET /api/pharmacyFastRetailSaleController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacyFastRetailSaleController/comment');
  }

  /** GET /api/pharmacyFastRetailSaleController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyFastRetailSaleController/patientDetailsEditable');
  }

  /** GET /api/pharmacyFastRetailSaleController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacyFastRetailSaleController/paymentMethod');
  }

  /** POST /api/pharmacyFastRetailSaleController/resetAll */
  resetAll(): Observable<void> {
    return this.http.post<void>('/api/pharmacyFastRetailSaleController/resetAll', null);
  }
}
