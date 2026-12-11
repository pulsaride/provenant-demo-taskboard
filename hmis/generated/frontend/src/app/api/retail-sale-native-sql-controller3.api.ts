// Typed client of the REST endpoints that replace the JSF backing bean `retailSaleNativeSqlController3`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, RetailSaleNativeSqlController3BillItemDataListView, RetailSaleNativeSqlController3BillItemView, RetailSaleNativeSqlController3CalculateBillItemListnerRequest, RetailSaleNativeSqlController3ItemDataForSubstitutionView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RetailSaleNativeSqlController3Api {
  private readonly http = inject(HttpClient);

  /** GET /api/retailSaleNativeSqlController3/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController3/balance');
  }

  /** GET /api/retailSaleNativeSqlController3/billItem */
  getBillItem(): Observable<RetailSaleNativeSqlController3BillItemView> {
    return this.http.get<RetailSaleNativeSqlController3BillItemView>('/api/retailSaleNativeSqlController3/billItem');
  }

  /** GET /api/retailSaleNativeSqlController3/billItemDataList */
  getBillItemDataList(): Observable<RetailSaleNativeSqlController3BillItemDataListView[]> {
    return this.http.get<RetailSaleNativeSqlController3BillItemDataListView[]>('/api/retailSaleNativeSqlController3/billItemDataList');
  }

  /** POST /api/retailSaleNativeSqlController3/calculateBillItemListner */
  calculateBillItemListner(body: RetailSaleNativeSqlController3CalculateBillItemListnerRequest): Observable<void> {
    return this.http.post<void>('/api/retailSaleNativeSqlController3/calculateBillItemListner', body);
  }

  /** GET /api/retailSaleNativeSqlController3/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController3/cashPaid');
  }

  /** GET /api/retailSaleNativeSqlController3/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/retailSaleNativeSqlController3/comment');
  }

  /** GET /api/retailSaleNativeSqlController3/intQty */
  getIntQty(): Observable<number> {
    return this.http.get<number>('/api/retailSaleNativeSqlController3/intQty');
  }

  /** GET /api/retailSaleNativeSqlController3/itemDataForSubstitution */
  getItemDataForSubstitution(): Observable<RetailSaleNativeSqlController3ItemDataForSubstitutionView> {
    return this.http.get<RetailSaleNativeSqlController3ItemDataForSubstitutionView>('/api/retailSaleNativeSqlController3/itemDataForSubstitution');
  }

  /** GET /api/retailSaleNativeSqlController3/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/retailSaleNativeSqlController3/patientDetailsEditable');
  }

  /** GET /api/retailSaleNativeSqlController3/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/retailSaleNativeSqlController3/paymentMethod');
  }

  /** GET /api/retailSaleNativeSqlController3/stockShortageMessage */
  getStockShortageMessage(): Observable<string> {
    return this.http.get<string>('/api/retailSaleNativeSqlController3/stockShortageMessage');
  }
}
