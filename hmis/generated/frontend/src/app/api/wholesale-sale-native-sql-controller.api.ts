// Typed client of the REST endpoints that replace the JSF backing bean `wholesaleSaleNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, WholesaleSaleNativeSqlControllerBillItemDataListView, WholesaleSaleNativeSqlControllerBillItemView, WholesaleSaleNativeSqlControllerCalculateBillItemListnerRequest, WholesaleSaleNativeSqlControllerItemDataForSubstitutionView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class WholesaleSaleNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/wholesaleSaleNativeSqlController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/wholesaleSaleNativeSqlController/balance');
  }

  /** GET /api/wholesaleSaleNativeSqlController/billItem */
  getBillItem(): Observable<WholesaleSaleNativeSqlControllerBillItemView> {
    return this.http.get<WholesaleSaleNativeSqlControllerBillItemView>('/api/wholesaleSaleNativeSqlController/billItem');
  }

  /** GET /api/wholesaleSaleNativeSqlController/billItemDataList */
  getBillItemDataList(): Observable<WholesaleSaleNativeSqlControllerBillItemDataListView[]> {
    return this.http.get<WholesaleSaleNativeSqlControllerBillItemDataListView[]>('/api/wholesaleSaleNativeSqlController/billItemDataList');
  }

  /** POST /api/wholesaleSaleNativeSqlController/calculateBillItemListner */
  calculateBillItemListner(body: WholesaleSaleNativeSqlControllerCalculateBillItemListnerRequest): Observable<void> {
    return this.http.post<void>('/api/wholesaleSaleNativeSqlController/calculateBillItemListner', body);
  }

  /** GET /api/wholesaleSaleNativeSqlController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/wholesaleSaleNativeSqlController/cashPaid');
  }

  /** GET /api/wholesaleSaleNativeSqlController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/wholesaleSaleNativeSqlController/comment');
  }

  /** GET /api/wholesaleSaleNativeSqlController/intQty */
  getIntQty(): Observable<number> {
    return this.http.get<number>('/api/wholesaleSaleNativeSqlController/intQty');
  }

  /** GET /api/wholesaleSaleNativeSqlController/itemDataForSubstitution */
  getItemDataForSubstitution(): Observable<WholesaleSaleNativeSqlControllerItemDataForSubstitutionView> {
    return this.http.get<WholesaleSaleNativeSqlControllerItemDataForSubstitutionView>('/api/wholesaleSaleNativeSqlController/itemDataForSubstitution');
  }

  /** GET /api/wholesaleSaleNativeSqlController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/wholesaleSaleNativeSqlController/patientDetailsEditable');
  }

  /** GET /api/wholesaleSaleNativeSqlController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/wholesaleSaleNativeSqlController/paymentMethod');
  }

  /** POST /api/wholesaleSaleNativeSqlController/resetAll */
  resetAll(): Observable<void> {
    return this.http.post<void>('/api/wholesaleSaleNativeSqlController/resetAll', null);
  }
}
