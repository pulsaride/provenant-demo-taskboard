// Typed client of the REST endpoints that replace the JSF backing bean `retailSaleNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, RetailSaleNativeSqlControllerBillItemDataListView, RetailSaleNativeSqlControllerBillItemView, RetailSaleNativeSqlControllerCalculateBillItemListnerRequest, RetailSaleNativeSqlControllerItemDataForSubstitutionView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RetailSaleNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/retailSaleNativeSqlController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController/balance');
  }

  /** GET /api/retailSaleNativeSqlController/billItem */
  getBillItem(): Observable<RetailSaleNativeSqlControllerBillItemView> {
    return this.http.get<RetailSaleNativeSqlControllerBillItemView>('/api/retailSaleNativeSqlController/billItem');
  }

  /** GET /api/retailSaleNativeSqlController/billItemDataList */
  getBillItemDataList(): Observable<RetailSaleNativeSqlControllerBillItemDataListView[]> {
    return this.http.get<RetailSaleNativeSqlControllerBillItemDataListView[]>('/api/retailSaleNativeSqlController/billItemDataList');
  }

  /** POST /api/retailSaleNativeSqlController/calculateBillItemListner */
  calculateBillItemListner(body: RetailSaleNativeSqlControllerCalculateBillItemListnerRequest): Observable<void> {
    return this.http.post<void>('/api/retailSaleNativeSqlController/calculateBillItemListner', body);
  }

  /** GET /api/retailSaleNativeSqlController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController/cashPaid');
  }

  /** GET /api/retailSaleNativeSqlController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/retailSaleNativeSqlController/comment');
  }

  /** GET /api/retailSaleNativeSqlController/intQty */
  getIntQty(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController/intQty');
  }

  /** GET /api/retailSaleNativeSqlController/itemDataForSubstitution */
  getItemDataForSubstitution(): Observable<RetailSaleNativeSqlControllerItemDataForSubstitutionView> {
    return this.http.get<RetailSaleNativeSqlControllerItemDataForSubstitutionView>('/api/retailSaleNativeSqlController/itemDataForSubstitution');
  }

  /** GET /api/retailSaleNativeSqlController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/retailSaleNativeSqlController/patientDetailsEditable');
  }

  /** GET /api/retailSaleNativeSqlController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/retailSaleNativeSqlController/paymentMethod');
  }

  /** POST /api/retailSaleNativeSqlController/pharmacyRetailSaleNative */
  pharmacyRetailSaleNative(): Observable<void> {
    return this.http.post<void>('/api/retailSaleNativeSqlController/pharmacyRetailSaleNative', null);
  }

  /** GET /api/retailSaleNativeSqlController/stockShortageMessage */
  getStockShortageMessage(): Observable<string> {
    return this.http.get<string>('/api/retailSaleNativeSqlController/stockShortageMessage');
  }
}
