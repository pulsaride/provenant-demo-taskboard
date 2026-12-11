// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyFastRetailSaleController3`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyFastRetailSaleController3Api {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyFastRetailSaleController3/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacyFastRetailSaleController3/balance');
  }

  /** GET /api/pharmacyFastRetailSaleController3/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacyFastRetailSaleController3/cashPaid');
  }

  /** GET /api/pharmacyFastRetailSaleController3/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacyFastRetailSaleController3/comment');
  }

  /** GET /api/pharmacyFastRetailSaleController3/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyFastRetailSaleController3/patientDetailsEditable');
  }

  /** GET /api/pharmacyFastRetailSaleController3/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacyFastRetailSaleController3/paymentMethod');
  }
}
