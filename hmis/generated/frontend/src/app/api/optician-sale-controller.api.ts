// Typed client of the REST endpoints that replace the JSF backing bean `opticianSaleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OpticianSaleControllerBillItemView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpticianSaleControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/opticianSaleController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/opticianSaleController/balance');
  }

  /** GET /api/opticianSaleController/billItem */
  getBillItem(): Observable<OpticianSaleControllerBillItemView> {
    return this.http.get<OpticianSaleControllerBillItemView>('/api/opticianSaleController/billItem');
  }

  /** GET /api/opticianSaleController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/opticianSaleController/cashPaid');
  }

  /** GET /api/opticianSaleController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/opticianSaleController/comment');
  }

  /** POST /api/opticianSaleController/navigateToPharmacyRetailSale */
  navigateToPharmacyRetailSale(): Observable<void> {
    return this.http.post<void>('/api/opticianSaleController/navigateToPharmacyRetailSale', null);
  }

  /** GET /api/opticianSaleController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/opticianSaleController/paymentMethod');
  }

  /** GET /api/opticianSaleController/strComment */
  getStrComment(): Observable<string> {
    return this.http.get<string>('/api/opticianSaleController/strComment');
  }
}
