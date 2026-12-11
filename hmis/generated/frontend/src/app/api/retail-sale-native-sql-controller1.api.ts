// Typed client of the REST endpoints that replace the JSF backing bean `retailSaleNativeSqlController1`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, RetailSaleNativeSqlController1BillItemDataListView, RetailSaleNativeSqlController1BillItemView, RetailSaleNativeSqlController1CalculateBillItemListnerRequest, RetailSaleNativeSqlController1ItemDataForSubstitutionView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RetailSaleNativeSqlController1Api {
  private readonly http = inject(HttpClient);

  /** GET /api/retailSaleNativeSqlController1/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController1/balance');
  }

  /** GET /api/retailSaleNativeSqlController1/billItem */
  getBillItem(): Observable<RetailSaleNativeSqlController1BillItemView> {
    return this.http.get<RetailSaleNativeSqlController1BillItemView>('/api/retailSaleNativeSqlController1/billItem');
  }

  /** GET /api/retailSaleNativeSqlController1/billItemDataList */
  getBillItemDataList(): Observable<RetailSaleNativeSqlController1BillItemDataListView[]> {
    return this.http.get<RetailSaleNativeSqlController1BillItemDataListView[]>('/api/retailSaleNativeSqlController1/billItemDataList');
  }

  /** POST /api/retailSaleNativeSqlController1/calculateBillItemListner */
  calculateBillItemListner(body: RetailSaleNativeSqlController1CalculateBillItemListnerRequest): Observable<void> {
    return this.http.post<void>('/api/retailSaleNativeSqlController1/calculateBillItemListner', body);
  }

  /** GET /api/retailSaleNativeSqlController1/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController1/cashPaid');
  }

  /** GET /api/retailSaleNativeSqlController1/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/retailSaleNativeSqlController1/comment');
  }

  /** GET /api/retailSaleNativeSqlController1/intQty */
  getIntQty(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController1/intQty');
  }

  /** GET /api/retailSaleNativeSqlController1/itemDataForSubstitution */
  getItemDataForSubstitution(): Observable<RetailSaleNativeSqlController1ItemDataForSubstitutionView> {
    return this.http.get<RetailSaleNativeSqlController1ItemDataForSubstitutionView>('/api/retailSaleNativeSqlController1/itemDataForSubstitution');
  }

  /** GET /api/retailSaleNativeSqlController1/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/retailSaleNativeSqlController1/patientDetailsEditable');
  }

  /** GET /api/retailSaleNativeSqlController1/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/retailSaleNativeSqlController1/paymentMethod');
  }

  /** GET /api/retailSaleNativeSqlController1/stockShortageMessage */
  getStockShortageMessage(): Observable<string> {
    return this.http.get<string>('/api/retailSaleNativeSqlController1/stockShortageMessage');
  }
}
