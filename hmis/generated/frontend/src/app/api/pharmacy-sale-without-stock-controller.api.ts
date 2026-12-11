// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySaleWithoutStockController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, PharmacySaleWithoutStockControllerBillItemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySaleWithoutStockControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacySaleWithoutStockController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleWithoutStockController/balance');
  }

  /** GET /api/pharmacySaleWithoutStockController/billItem */
  getBillItem(): Observable<PharmacySaleWithoutStockControllerBillItemView> {
    return this.http.get<PharmacySaleWithoutStockControllerBillItemView>('/api/pharmacySaleWithoutStockController/billItem');
  }

  /** GET /api/pharmacySaleWithoutStockController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleWithoutStockController/cashPaid');
  }

  /** GET /api/pharmacySaleWithoutStockController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleWithoutStockController/comment');
  }

  /** GET /api/pharmacySaleWithoutStockController/errorMessage */
  getErrorMessage(): Observable<string> {
    return this.http.get<string>('/api/pharmacySaleWithoutStockController/errorMessage');
  }

  /** GET /api/pharmacySaleWithoutStockController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacySaleWithoutStockController/paymentMethod');
  }
}
