// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySaleController1`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySaleController1Api {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacySaleController1/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleController1/balance');
  }

  /** GET /api/pharmacySaleController1/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleController1/cashPaid');
  }

  /** GET /api/pharmacySaleController1/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleController1/comment');
  }

  /** GET /api/pharmacySaleController1/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacySaleController1/patientDetailsEditable');
  }

  /** GET /api/pharmacySaleController1/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacySaleController1/paymentMethod');
  }
}
