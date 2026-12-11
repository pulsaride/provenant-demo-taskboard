// Typed client of the REST endpoints that replace the JSF backing bean `billSearch`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillClassType, BillSearchBillPaymentsView, BillSearchCancelExpenseBillRequest, BillSearchCancelIncomeBillRequest, BillSearchCancelProfessionalPaymentBillRequest, BillSearchSearchKeywordView, BillType, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BillSearchApi {
  private readonly http = inject(HttpClient);

  /** POST /api/billSearch/approveCancellation */
  approveCancellation(): Observable<void> {
    return this.http.post<void>('/api/billSearch/approveCancellation', null);
  }

  /** GET /api/billSearch/billClassType */
  getBillClassType(): Observable<BillClassType> {
    return this.http.get<BillClassType>('/api/billSearch/billClassType');
  }

  /** GET /api/billSearch/billItemSize */
  getBillItemSize(): Observable<number> {
    return this.http.get<number>('/api/billSearch/billItemSize');
  }

  /** GET /api/billSearch/billPayments */
  getBillPayments(): Observable<BillSearchBillPaymentsView[]> {
    return this.http.get<BillSearchBillPaymentsView[]>('/api/billSearch/billPayments');
  }

  /** GET /api/billSearch/billType */
  getBillType(): Observable<BillType> {
    return this.http.get<BillType>('/api/billSearch/billType');
  }

  /** POST /api/billSearch/cancelCashInBill */
  cancelCashInBill(body: string): Observable<void> {
    return this.http.post<void>('/api/billSearch/cancelCashInBill', body);
  }

  /** POST /api/billSearch/cancelCashOutBill */
  cancelCashOutBill(body: string): Observable<void> {
    return this.http.post<void>('/api/billSearch/cancelCashOutBill', body);
  }

  /** POST /api/billSearch/cancelExpenseBill */
  cancelExpenseBill(body: BillSearchCancelExpenseBillRequest): Observable<void> {
    return this.http.post<void>('/api/billSearch/cancelExpenseBill', body);
  }

  /** POST /api/billSearch/cancelIncomeBill */
  cancelIncomeBill(body: BillSearchCancelIncomeBillRequest): Observable<void> {
    return this.http.post<void>('/api/billSearch/cancelIncomeBill', body);
  }

  /** POST /api/billSearch/cancelProfessionalPaymentBill */
  cancelProfessionalPaymentBill(body: BillSearchCancelProfessionalPaymentBillRequest): Observable<void> {
    return this.http.post<void>('/api/billSearch/cancelProfessionalPaymentBill', body);
  }

  /** GET /api/billSearch/cashTotal */
  getCashTotal(): Observable<number> {
    return this.http.get<number>('/api/billSearch/cashTotal');
  }

  /** GET /api/billSearch/changeFromInstitutionReason */
  getChangeFromInstitutionReason(): Observable<string> {
    return this.http.get<string>('/api/billSearch/changeFromInstitutionReason');
  }

  /** GET /api/billSearch/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/billSearch/comment');
  }

  /** GET /api/billSearch/creditCardTotal */
  getCreditCardTotal(): Observable<number> {
    return this.http.get<number>('/api/billSearch/creditCardTotal');
  }

  /** GET /api/billSearch/creditTotal */
  getCreditTotal(): Observable<number> {
    return this.http.get<number>('/api/billSearch/creditTotal');
  }

  /** GET /api/billSearch/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/billSearch/fromDate');
  }

  /** GET /api/billSearch/multiplePaymentsTotal */
  getMultiplePaymentsTotal(): Observable<number> {
    return this.http.get<number>('/api/billSearch/multiplePaymentsTotal');
  }

  /** POST /api/billSearch/navigateToAdminBillByAtomicBillType */
  navigateToAdminBillByAtomicBillType(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToAdminBillByAtomicBillType', null);
  }

  /** POST /api/billSearch/navigateToAdminBillByAtomicBillTypeByBillId */
  navigateToAdminBillByAtomicBillTypeByBillId(params: { BillId: number }): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToAdminBillByAtomicBillTypeByBillId', null, { params: query(params) });
  }

  /** POST /api/billSearch/navigateToBillPaymentOpdBill */
  navigateToBillPaymentOpdBill(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToBillPaymentOpdBill', null);
  }

  /** POST /api/billSearch/navigateToCancelExpenseBill */
  navigateToCancelExpenseBill(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToCancelExpenseBill', null);
  }

  /** POST /api/billSearch/navigateToCancelIncomeBill */
  navigateToCancelIncomeBill(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToCancelIncomeBill', null);
  }

  /** POST /api/billSearch/navigateToCancelOpdBill */
  navigateToCancelOpdBill(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToCancelOpdBill', null);
  }

  /** POST /api/billSearch/navigateToCancelOpdProfessionalPaymentBill */
  navigateToCancelOpdProfessionalPaymentBill(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToCancelOpdProfessionalPaymentBill', null);
  }

  /** POST /api/billSearch/navigateToCcOriginalBillPrint */
  navigateToCcOriginalBillPrint(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToCcOriginalBillPrint', null);
  }

  /** POST /api/billSearch/navigateToDirectPurchaseReturn */
  navigateToDirectPurchaseReturn(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToDirectPurchaseReturn', null);
  }

  /** POST /api/billSearch/navigateToDownloadBillsAndBillItems */
  navigateToDownloadBillsAndBillItems(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToDownloadBillsAndBillItems', null);
  }

  /** POST /api/billSearch/navigateToDownloadBillsAndBillItems1 */
  navigateToDownloadBillsAndBillItems1(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToDownloadBillsAndBillItems1', null);
  }

  /** POST /api/billSearch/navigateToEditPayment */
  navigateToEditPayment(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToEditPayment', null);
  }

  /** POST /api/billSearch/navigateToManageBillByAtomicBillType */
  navigateToManageBillByAtomicBillType(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToManageBillByAtomicBillType', null);
  }

  /** POST /api/billSearch/navigateToManageBillByAtomicBillTypeByBillId */
  navigateToManageBillByAtomicBillTypeByBillId(params: { BillId: number }): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToManageBillByAtomicBillTypeByBillId', null, { params: query(params) });
  }

  /** POST /api/billSearch/navigateToManageCollectingCentreBill */
  navigateToManageCollectingCentreBill(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToManageCollectingCentreBill', null);
  }

  /** POST /api/billSearch/navigateToPharmacyGrnReturnBillView */
  navigateToPharmacyGrnReturnBillView(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToPharmacyGrnReturnBillView', null);
  }

  /** POST /api/billSearch/navigateToReprintOpdProfessionalPaymentBill */
  navigateToReprintOpdProfessionalPaymentBill(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToReprintOpdProfessionalPaymentBill', null);
  }

  /** POST /api/billSearch/navigateToViewBillByAtomicBillType */
  navigateToViewBillByAtomicBillType(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewBillByAtomicBillType', null);
  }

  /** POST /api/billSearch/navigateToViewBillByAtomicBillTypeByBillId */
  navigateToViewBillByAtomicBillTypeByBillId(params: { BillId: number }): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewBillByAtomicBillTypeByBillId', null, { params: query(params) });
  }

  /** POST /api/billSearch/navigateToViewBillByAtomicBillTypeByBillItemId */
  navigateToViewBillByAtomicBillTypeByBillItemId(params: { BillItemId: number }): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewBillByAtomicBillTypeByBillItemId', null, { params: query(params) });
  }

  /** POST /api/billSearch/navigateToViewBillByAtomicBillTypeBySelectedId */
  navigateToViewBillByAtomicBillTypeBySelectedId(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewBillByAtomicBillTypeBySelectedId', null);
  }

  /** POST /api/billSearch/navigateToViewOpdBill */
  navigateToViewOpdBill(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewOpdBill', null);
  }

  /** POST /api/billSearch/navigateToViewOpdProfessionalPaymentsDone */
  navigateToViewOpdProfessionalPaymentsDone(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewOpdProfessionalPaymentsDone', null);
  }

  /** POST /api/billSearch/navigateToViewOpdProfessionalPaymentsDoneByUser */
  navigateToViewOpdProfessionalPaymentsDoneByUser(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewOpdProfessionalPaymentsDoneByUser', null);
  }

  /** POST /api/billSearch/navigateToViewOpdProfessionalPaymentsDue */
  navigateToViewOpdProfessionalPaymentsDue(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewOpdProfessionalPaymentsDue', null);
  }

  /** POST /api/billSearch/navigateToViewPharmacySettledPreBill */
  navigateToViewPharmacySettledPreBill(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewPharmacySettledPreBill', null);
  }

  /** POST /api/billSearch/navigateToViewPo */
  navigateToViewPo(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewPo', null, { params: query(params) });
  }

  /** POST /api/billSearch/navigateToViewSingleOpdBill */
  navigateToViewSingleOpdBill(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateToViewSingleOpdBill', null);
  }

  /** POST /api/billSearch/navigateViewOpdBillByBillTypeAtomic */
  navigateViewOpdBillByBillTypeAtomic(): Observable<void> {
    return this.http.post<void>('/api/billSearch/navigateViewOpdBillByBillTypeAtomic', null);
  }

  /** GET /api/billSearch/patientDepositsTotal */
  getPatientDepositsTotal(): Observable<number> {
    return this.http.get<number>('/api/billSearch/patientDepositsTotal');
  }

  /** GET /api/billSearch/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/billSearch/paymentMethod');
  }

  /** GET /api/billSearch/paymentMethods */
  getPaymentMethods(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/billSearch/paymentMethods');
  }

  /** POST /api/billSearch/recreateModel */
  recreateModel(): Observable<void> {
    return this.http.post<void>('/api/billSearch/recreateModel', null);
  }

  /** POST /api/billSearch/recreateModel2 */
  recreateModel2(): Observable<void> {
    return this.http.post<void>('/api/billSearch/recreateModel2', null);
  }

  /** GET /api/billSearch/refundAmount */
  getRefundAmount(): Observable<number> {
    return this.http.get<number>('/api/billSearch/refundAmount');
  }

  /** GET /api/billSearch/searchKeyword */
  getSearchKeyword(): Observable<BillSearchSearchKeywordView> {
    return this.http.get<BillSearchSearchKeywordView>('/api/billSearch/searchKeyword');
  }

  /** GET /api/billSearch/slipTotal */
  getSlipTotal(): Observable<number> {
    return this.http.get<number>('/api/billSearch/slipTotal');
  }

  /** GET /api/billSearch/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/billSearch/toDate');
  }
}
