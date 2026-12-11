// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySaleForCashierController2`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, PharmacySaleForCashierController2BillItemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySaleForCashierController2Api {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacySaleForCashierController2/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleForCashierController2/balance');
  }

  /** GET /api/pharmacySaleForCashierController2/billItem */
  getBillItem(): Observable<PharmacySaleForCashierController2BillItemView> {
    return this.http.get<PharmacySaleForCashierController2BillItemView>('/api/pharmacySaleForCashierController2/billItem');
  }

  /** GET /api/pharmacySaleForCashierController2/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleForCashierController2/cashPaid');
  }

  /** GET /api/pharmacySaleForCashierController2/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleForCashierController2/comment');
  }

  /** POST /api/pharmacySaleForCashierController2/navigateToPharmacyBillForCashier */
  navigateToPharmacyBillForCashier(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleForCashierController2/navigateToPharmacyBillForCashier', null);
  }

  /** GET /api/pharmacySaleForCashierController2/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacySaleForCashierController2/paymentMethod');
  }
}
