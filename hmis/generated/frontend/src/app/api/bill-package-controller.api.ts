// Typed client of the REST endpoints that replace the JSF backing bean `billPackageController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillPackageControllerBatchBillView, BillPackageControllerCancelPackageBillRequest, BillPackageControllerCurrentBillItemView, BillPackageControllerLstBillComponentsView, BillPackageControllerNavigateToSearchOpdPackageBillsRequest, BillPackageControllerPaymentsView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BillPackageControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/billPackageController/batchBill */
  getBatchBill(): Observable<BillPackageControllerBatchBillView> {
    return this.http.get<BillPackageControllerBatchBillView>('/api/billPackageController/batchBill');
  }

  /** POST /api/billPackageController/cancelPackageBill */
  cancelPackageBill(body: BillPackageControllerCancelPackageBillRequest): Observable<void> {
    return this.http.post<void>('/api/billPackageController/cancelPackageBill', body);
  }

  /** GET /api/billPackageController/cashBalance */
  getCashBalance(): Observable<number> {
    return this.http.get<number>('/api/billPackageController/cashBalance');
  }

  /** POST /api/billPackageController/clearBillValues */
  clearBillValues(): Observable<void> {
    return this.http.post<void>('/api/billPackageController/clearBillValues', null);
  }

  /** GET /api/billPackageController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/billPackageController/comment');
  }

  /** GET /api/billPackageController/currentBillItem */
  getCurrentBillItem(): Observable<BillPackageControllerCurrentBillItemView> {
    return this.http.get<BillPackageControllerCurrentBillItemView>('/api/billPackageController/currentBillItem');
  }

  /** GET /api/billPackageController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/billPackageController/discount');
  }

  /** GET /api/billPackageController/lstBillComponents */
  getLstBillComponents(): Observable<BillPackageControllerLstBillComponentsView[]> {
    return this.http.get<BillPackageControllerLstBillComponentsView[]>('/api/billPackageController/lstBillComponents');
  }

  /** POST /api/billPackageController/navigateToCancelOpdPackageBatchBill */
  navigateToCancelOpdPackageBatchBill(): Observable<void> {
    return this.http.post<void>('/api/billPackageController/navigateToCancelOpdPackageBatchBill', null);
  }

  /** POST /api/billPackageController/navigateToCancelOpdPackageBill */
  navigateToCancelOpdPackageBill(): Observable<void> {
    return this.http.post<void>('/api/billPackageController/navigateToCancelOpdPackageBill', null);
  }

  /** POST /api/billPackageController/navigateToSearchOpdPackageBills */
  navigateToSearchOpdPackageBills(body: BillPackageControllerNavigateToSearchOpdPackageBillsRequest): Observable<void> {
    return this.http.post<void>('/api/billPackageController/navigateToSearchOpdPackageBills', body);
  }

  /** GET /api/billPackageController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/billPackageController/netTotal');
  }

  /** GET /api/billPackageController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/billPackageController/patientDetailsEditable');
  }

  /** GET /api/billPackageController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/billPackageController/paymentMethod');
  }

  /** GET /api/billPackageController/paymentMethods */
  getPaymentMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/billPackageController/paymentMethods');
  }

  /** GET /api/billPackageController/payments */
  getPayments(): Observable<BillPackageControllerPaymentsView[]> {
    return this.http.get<BillPackageControllerPaymentsView[]>('/api/billPackageController/payments');
  }

  /** GET /api/billPackageController/tenderedAmount */
  getTenderedAmount(): Observable<number> {
    return this.http.get<number>('/api/billPackageController/tenderedAmount');
  }

  /** GET /api/billPackageController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/billPackageController/total');
  }
}
