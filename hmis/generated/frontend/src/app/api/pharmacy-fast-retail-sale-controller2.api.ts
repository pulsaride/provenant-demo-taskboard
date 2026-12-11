// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyFastRetailSaleController2`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyFastRetailSaleController2Api {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyFastRetailSaleController2/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacyFastRetailSaleController2/balance');
  }

  /** GET /api/pharmacyFastRetailSaleController2/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacyFastRetailSaleController2/cashPaid');
  }

  /** GET /api/pharmacyFastRetailSaleController2/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacyFastRetailSaleController2/comment');
  }

  /** GET /api/pharmacyFastRetailSaleController2/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyFastRetailSaleController2/patientDetailsEditable');
  }

  /** GET /api/pharmacyFastRetailSaleController2/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacyFastRetailSaleController2/paymentMethod');
  }
}
