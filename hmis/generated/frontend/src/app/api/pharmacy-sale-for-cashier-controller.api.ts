// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySaleForCashierController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, PharmacySaleForCashierControllerBillItemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySaleForCashierControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacySaleForCashierController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleForCashierController/balance');
  }

  /** GET /api/pharmacySaleForCashierController/billItem */
  getBillItem(): Observable<PharmacySaleForCashierControllerBillItemView> {
    return this.http.get<PharmacySaleForCashierControllerBillItemView>('/api/pharmacySaleForCashierController/billItem');
  }

  /** GET /api/pharmacySaleForCashierController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleForCashierController/cashPaid');
  }

  /** GET /api/pharmacySaleForCashierController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleForCashierController/comment');
  }

  /** POST /api/pharmacySaleForCashierController/navigateToPharmacyBillForCashier */
  navigateToPharmacyBillForCashier(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleForCashierController/navigateToPharmacyBillForCashier', null);
  }

  /** POST /api/pharmacySaleForCashierController/navigateToPharmacyBillForCashierFromMenu */
  navigateToPharmacyBillForCashierFromMenu(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleForCashierController/navigateToPharmacyBillForCashierFromMenu', null);
  }

  /** GET /api/pharmacySaleForCashierController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacySaleForCashierController/paymentMethod');
  }
}
