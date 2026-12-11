// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySaleController2`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySaleController2Api {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacySaleController2/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleController2/balance');
  }

  /** GET /api/pharmacySaleController2/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleController2/cashPaid');
  }

  /** GET /api/pharmacySaleController2/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleController2/comment');
  }

  /** GET /api/pharmacySaleController2/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacySaleController2/patientDetailsEditable');
  }

  /** GET /api/pharmacySaleController2/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacySaleController2/paymentMethod');
  }
}
