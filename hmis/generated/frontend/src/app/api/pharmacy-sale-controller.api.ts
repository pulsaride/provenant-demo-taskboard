// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySaleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySaleControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacySaleController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleController/balance');
  }

  /** GET /api/pharmacySaleController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleController/cashPaid');
  }

  /** GET /api/pharmacySaleController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleController/comment');
  }

  /** GET /api/pharmacySaleController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacySaleController/patientDetailsEditable');
  }

  /** GET /api/pharmacySaleController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacySaleController/paymentMethod');
  }

  /** POST /api/pharmacySaleController/prepareNewPharmacyBillForMembers */
  prepareNewPharmacyBillForMembers(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleController/prepareNewPharmacyBillForMembers', null);
  }

  /** GET /api/pharmacySaleController/prescriptionHtml */
  getPrescriptionHtml(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleController/prescriptionHtml');
  }
}
