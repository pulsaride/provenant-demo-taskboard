// Typed client of the REST endpoints that replace the JSF backing bean `billReturnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillReturnControllerOnPaymentMethodChangeRequest, BillReturnControllerOriginalBillItemsAvailableToReturnView, BillReturnControllerSettleOpdReturnBillRequest, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BillReturnControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/billReturnController/calculateRefundingAmount */
  calculateRefundingAmount(body: string): Observable<void> {
    return this.http.post<void>('/api/billReturnController/calculateRefundingAmount', body);
  }

  /** POST /api/billReturnController/navigateToOPDBillSearchFormRefundOpdBillView */
  navigateToOPDBillSearchFormRefundOpdBillView(): Observable<void> {
    return this.http.post<void>('/api/billReturnController/navigateToOPDBillSearchFormRefundOpdBillView', null);
  }

  /** POST /api/billReturnController/onPaymentMethodChange */
  onPaymentMethodChange(body: BillReturnControllerOnPaymentMethodChangeRequest): Observable<void> {
    return this.http.post<void>('/api/billReturnController/onPaymentMethodChange', body);
  }

  /** GET /api/billReturnController/originalBillItemsAvailableToReturn */
  getOriginalBillItemsAvailableToReturn(): Observable<BillReturnControllerOriginalBillItemsAvailableToReturnView[]> {
    return this.http.get<BillReturnControllerOriginalBillItemsAvailableToReturnView[]>('/api/billReturnController/originalBillItemsAvailableToReturn');
  }

  /** GET /api/billReturnController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/billReturnController/paymentMethod');
  }

  /** GET /api/billReturnController/paymentMethods */
  getPaymentMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/billReturnController/paymentMethods');
  }

  /** GET /api/billReturnController/refundComment */
  getRefundComment(): Observable<string> {
    return this.http.get<string>('/api/billReturnController/refundComment');
  }

  /** GET /api/billReturnController/refundingTotalAmount */
  getRefundingTotalAmount(): Observable<number> {
    return this.http.get<number>('/api/billReturnController/refundingTotalAmount');
  }

  /** POST /api/billReturnController/selectAllItems */
  selectAllItems(body: string): Observable<void> {
    return this.http.post<void>('/api/billReturnController/selectAllItems', body);
  }

  /** POST /api/billReturnController/settleCCReturnBill */
  settleCCReturnBill(body: string): Observable<void> {
    return this.http.post<void>('/api/billReturnController/settleCCReturnBill', body);
  }

  /** POST /api/billReturnController/settleOpdReturnBill */
  settleOpdReturnBill(body: BillReturnControllerSettleOpdReturnBillRequest): Observable<void> {
    return this.http.post<void>('/api/billReturnController/settleOpdReturnBill', body);
  }

  /** POST /api/billReturnController/unSelectAllItems */
  unSelectAllItems(body: string): Observable<void> {
    return this.http.post<void>('/api/billReturnController/unSelectAllItems', body);
  }
}
