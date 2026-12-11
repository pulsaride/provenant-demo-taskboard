// Typed client of the REST endpoints that replace the JSF backing bean `retailSaleForCashierNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, RetailSaleForCashierNativeSqlControllerBillItemDataListView, RetailSaleForCashierNativeSqlControllerBillItemView, RetailSaleForCashierNativeSqlControllerCalculateBillItemListnerRequest, RetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RetailSaleForCashierNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/retailSaleForCashierNativeSqlController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/retailSaleForCashierNativeSqlController/balance');
  }

  /** GET /api/retailSaleForCashierNativeSqlController/billItem */
  getBillItem(): Observable<RetailSaleForCashierNativeSqlControllerBillItemView> {
    return this.http.get<RetailSaleForCashierNativeSqlControllerBillItemView>('/api/retailSaleForCashierNativeSqlController/billItem');
  }

  /** GET /api/retailSaleForCashierNativeSqlController/billItemDataList */
  getBillItemDataList(): Observable<RetailSaleForCashierNativeSqlControllerBillItemDataListView[]> {
    return this.http.get<RetailSaleForCashierNativeSqlControllerBillItemDataListView[]>('/api/retailSaleForCashierNativeSqlController/billItemDataList');
  }

  /** POST /api/retailSaleForCashierNativeSqlController/calculateBillItemListner */
  calculateBillItemListner(body: RetailSaleForCashierNativeSqlControllerCalculateBillItemListnerRequest): Observable<void> {
    return this.http.post<void>('/api/retailSaleForCashierNativeSqlController/calculateBillItemListner', body);
  }

  /** GET /api/retailSaleForCashierNativeSqlController/cashPaid */
  getCashPaid(): Observable<number> {
    return this.http.get<number>('/api/retailSaleForCashierNativeSqlController/cashPaid');
  }

  /** GET /api/retailSaleForCashierNativeSqlController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/retailSaleForCashierNativeSqlController/comment');
  }

  /** GET /api/retailSaleForCashierNativeSqlController/intQty */
  getIntQty(): Observable<number> {
    return this.http.get<number>('/api/retailSaleForCashierNativeSqlController/intQty');
  }

  /** GET /api/retailSaleForCashierNativeSqlController/itemDataForSubstitution */
  getItemDataForSubstitution(): Observable<RetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView> {
    return this.http.get<RetailSaleForCashierNativeSqlControllerItemDataForSubstitutionView>('/api/retailSaleForCashierNativeSqlController/itemDataForSubstitution');
  }

  /** POST /api/retailSaleForCashierNativeSqlController/navigateToPharmacyBillForCashierNativeFromMenu */
  navigateToPharmacyBillForCashierNativeFromMenu(): Observable<void> {
    return this.http.post<void>('/api/retailSaleForCashierNativeSqlController/navigateToPharmacyBillForCashierNativeFromMenu', null);
  }

  /** GET /api/retailSaleForCashierNativeSqlController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/retailSaleForCashierNativeSqlController/patientDetailsEditable');
  }

  /** GET /api/retailSaleForCashierNativeSqlController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/retailSaleForCashierNativeSqlController/paymentMethod');
  }
}
