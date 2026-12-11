// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyRefundForItemReturnsController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacyRefundForItemReturnsControllerBillDTOsView, PharmacyRefundForItemReturnsControllerRefundBillView, PharmacyRefundForItemReturnsControllerSearchKeywordView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyRefundForItemReturnsControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyRefundForItemReturnsController/billDTOs */
  getBillDTOs(): Observable<PharmacyRefundForItemReturnsControllerBillDTOsView[]> {
    return this.http.get<PharmacyRefundForItemReturnsControllerBillDTOsView[]>('/api/pharmacyRefundForItemReturnsController/billDTOs');
  }

  /** GET /api/pharmacyRefundForItemReturnsController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyRefundForItemReturnsController/fromDate');
  }

  /** GET /api/pharmacyRefundForItemReturnsController/refundBill */
  getRefundBill(): Observable<PharmacyRefundForItemReturnsControllerRefundBillView> {
    return this.http.get<PharmacyRefundForItemReturnsControllerRefundBillView>('/api/pharmacyRefundForItemReturnsController/refundBill');
  }

  /** GET /api/pharmacyRefundForItemReturnsController/refundComment */
  getRefundComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacyRefundForItemReturnsController/refundComment');
  }

  /** GET /api/pharmacyRefundForItemReturnsController/searchKeyword */
  getSearchKeyword(): Observable<PharmacyRefundForItemReturnsControllerSearchKeywordView> {
    return this.http.get<PharmacyRefundForItemReturnsControllerSearchKeywordView>('/api/pharmacyRefundForItemReturnsController/searchKeyword');
  }

  /** GET /api/pharmacyRefundForItemReturnsController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyRefundForItemReturnsController/toDate');
  }
}
