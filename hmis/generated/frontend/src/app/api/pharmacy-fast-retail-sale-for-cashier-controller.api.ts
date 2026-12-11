// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyFastRetailSaleForCashierController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyFastRetailSaleForCashierControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyFastRetailSaleForCashierController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacyFastRetailSaleForCashierController/balance');
  }

  /** GET /api/pharmacyFastRetailSaleForCashierController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacyFastRetailSaleForCashierController/cashPaid');
  }

  /** GET /api/pharmacyFastRetailSaleForCashierController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacyFastRetailSaleForCashierController/comment');
  }

  /** GET /api/pharmacyFastRetailSaleForCashierController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyFastRetailSaleForCashierController/patientDetailsEditable');
  }

  /** GET /api/pharmacyFastRetailSaleForCashierController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacyFastRetailSaleForCashierController/paymentMethod');
  }

  /** POST /api/pharmacyFastRetailSaleForCashierController/resetAll */
  resetAll(): Observable<void> {
    return this.http.post<void>('/api/pharmacyFastRetailSaleForCashierController/resetAll', null);
  }
}
