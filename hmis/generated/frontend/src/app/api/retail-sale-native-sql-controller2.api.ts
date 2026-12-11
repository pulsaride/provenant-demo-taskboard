// Typed client of the REST endpoints that replace the JSF backing bean `retailSaleNativeSqlController2`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, RetailSaleNativeSqlController2BillItemDataListView, RetailSaleNativeSqlController2BillItemView, RetailSaleNativeSqlController2CalculateBillItemListnerRequest, RetailSaleNativeSqlController2ItemDataForSubstitutionView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RetailSaleNativeSqlController2Api {
  private readonly http = inject(HttpClient);

  /** GET /api/retailSaleNativeSqlController2/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController2/balance');
  }

  /** GET /api/retailSaleNativeSqlController2/billItem */
  getBillItem(): Observable<RetailSaleNativeSqlController2BillItemView> {
    return this.http.get<RetailSaleNativeSqlController2BillItemView>('/api/retailSaleNativeSqlController2/billItem');
  }

  /** GET /api/retailSaleNativeSqlController2/billItemDataList */
  getBillItemDataList(): Observable<RetailSaleNativeSqlController2BillItemDataListView[]> {
    return this.http.get<RetailSaleNativeSqlController2BillItemDataListView[]>('/api/retailSaleNativeSqlController2/billItemDataList');
  }

  /** POST /api/retailSaleNativeSqlController2/calculateBillItemListner */
  calculateBillItemListner(body: RetailSaleNativeSqlController2CalculateBillItemListnerRequest): Observable<void> {
    return this.http.post<void>('/api/retailSaleNativeSqlController2/calculateBillItemListner', body);
  }

  /** GET /api/retailSaleNativeSqlController2/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController2/cashPaid');
  }

  /** GET /api/retailSaleNativeSqlController2/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/retailSaleNativeSqlController2/comment');
  }

  /** GET /api/retailSaleNativeSqlController2/intQty */
  getIntQty(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController2/intQty');
  }

  /** GET /api/retailSaleNativeSqlController2/itemDataForSubstitution */
  getItemDataForSubstitution(): Observable<RetailSaleNativeSqlController2ItemDataForSubstitutionView> {
    return this.http.get<RetailSaleNativeSqlController2ItemDataForSubstitutionView>('/api/retailSaleNativeSqlController2/itemDataForSubstitution');
  }

  /** GET /api/retailSaleNativeSqlController2/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/retailSaleNativeSqlController2/patientDetailsEditable');
  }

  /** GET /api/retailSaleNativeSqlController2/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/retailSaleNativeSqlController2/paymentMethod');
  }

  /** GET /api/retailSaleNativeSqlController2/stockShortageMessage */
  getStockShortageMessage(): Observable<string> {
    return this.http.get<string>('/api/retailSaleNativeSqlController2/stockShortageMessage');
  }
}
