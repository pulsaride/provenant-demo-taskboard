// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySaleForCashierController1`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, PharmacySaleForCashierController1BillItemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySaleForCashierController1Api {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacySaleForCashierController1/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleForCashierController1/balance');
  }

  /** GET /api/pharmacySaleForCashierController1/billItem */
  getBillItem(): Observable<PharmacySaleForCashierController1BillItemView> {
    return this.http.get<PharmacySaleForCashierController1BillItemView>('/api/pharmacySaleForCashierController1/billItem');
  }

  /** GET /api/pharmacySaleForCashierController1/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleForCashierController1/cashPaid');
  }

  /** GET /api/pharmacySaleForCashierController1/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleForCashierController1/comment');
  }

  /** POST /api/pharmacySaleForCashierController1/navigateToPharmacyBillForCashier */
  navigateToPharmacyBillForCashier(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleForCashierController1/navigateToPharmacyBillForCashier', null);
  }

  /** GET /api/pharmacySaleForCashierController1/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacySaleForCashierController1/paymentMethod');
  }
}
