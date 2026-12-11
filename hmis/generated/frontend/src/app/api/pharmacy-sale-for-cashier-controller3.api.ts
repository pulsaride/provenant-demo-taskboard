// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySaleForCashierController3`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, PharmacySaleForCashierController3BillItemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySaleForCashierController3Api {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacySaleForCashierController3/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleForCashierController3/balance');
  }

  /** GET /api/pharmacySaleForCashierController3/billItem */
  getBillItem(): Observable<PharmacySaleForCashierController3BillItemView> {
    return this.http.get<PharmacySaleForCashierController3BillItemView>('/api/pharmacySaleForCashierController3/billItem');
  }

  /** GET /api/pharmacySaleForCashierController3/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleForCashierController3/cashPaid');
  }

  /** GET /api/pharmacySaleForCashierController3/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleForCashierController3/comment');
  }

  /** POST /api/pharmacySaleForCashierController3/navigateToPharmacyBillForCashier */
  navigateToPharmacyBillForCashier(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleForCashierController3/navigateToPharmacyBillForCashier', null);
  }

  /** GET /api/pharmacySaleForCashierController3/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacySaleForCashierController3/paymentMethod');
  }
}
