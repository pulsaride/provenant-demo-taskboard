// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyFastRetailSaleController1`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyFastRetailSaleController1Api {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyFastRetailSaleController1/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacyFastRetailSaleController1/balance');
  }

  /** GET /api/pharmacyFastRetailSaleController1/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacyFastRetailSaleController1/cashPaid');
  }

  /** GET /api/pharmacyFastRetailSaleController1/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacyFastRetailSaleController1/comment');
  }

  /** GET /api/pharmacyFastRetailSaleController1/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyFastRetailSaleController1/patientDetailsEditable');
  }

  /** GET /api/pharmacyFastRetailSaleController1/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacyFastRetailSaleController1/paymentMethod');
  }
}
