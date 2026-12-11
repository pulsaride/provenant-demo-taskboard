// Typed client of the REST endpoints that replace the JSF backing bean `supplierPaymentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SupplierPaymentControllerApprovePaymentRequest, SupplierPaymentControllerCompleteApprovedAndSettledSupplierPaymentRequest, SupplierPaymentControllerCompletePaymentRequest, SupplierPaymentControllerCurrentSummeryBillItemsView, SupplierPaymentControllerDealorCreditAgeView, SupplierPaymentControllerFillAllCreditBillsRequest, SupplierPaymentControllerFillApprovedSupplierPaymentsToCompleteRequest, SupplierPaymentControllerFillPharmacyDueRequest, SupplierPaymentControllerFillSettledCreditBillsRequest, SupplierPaymentControllerFillSettledCreditPharmacyBillsRequest, SupplierPaymentControllerFillSettledCreditStoreBillsRequest, SupplierPaymentControllerFillSupplierPaymentsDoneRequest, SupplierPaymentControllerFillSupplierPaymentsToApproveRequest, SupplierPaymentControllerFillSupplierPaymentsToSettleRequest, SupplierPaymentControllerFillUnsettledCreditBillsRequest, SupplierPaymentControllerFillUnsettledCreditPharmacyBillsRequest, SupplierPaymentControllerFillUnsettledCreditPharmacyReturnBillsRequest, SupplierPaymentControllerFillUnsettledCreditStoreBillsRequest, SupplierPaymentControllerNavigateToPrepareSupplierPaymentForAllSelectedBillsRequest, SupplierPaymentControllerNavigateToStartSupplierPaymentOfSelectedBillsRequest, SupplierPaymentControllerSettleApproveSupplierPaymentRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SupplierPaymentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/supplierPaymentController/acPayeeOnly */
  getAcPayeeOnly(): Observable<boolean> {
    return this.http.get<boolean>('/api/supplierPaymentController/acPayeeOnly');
  }

  /** POST /api/supplierPaymentController/approvePayment */
  approvePayment(body: SupplierPaymentControllerApprovePaymentRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/approvePayment', body);
  }

  /** GET /api/supplierPaymentController/balance */
  getBalance(): Observable<number> {
    return this.http.get<number>('/api/supplierPaymentController/balance');
  }

  /** GET /api/supplierPaymentController/chequeFromDate */
  getChequeFromDate(): Observable<string> {
    return this.http.get<string>('/api/supplierPaymentController/chequeFromDate');
  }

  /** GET /api/supplierPaymentController/chequeNo */
  getChequeNo(): Observable<string> {
    return this.http.get<string>('/api/supplierPaymentController/chequeNo');
  }

  /** GET /api/supplierPaymentController/chequeToDate */
  getChequeToDate(): Observable<string> {
    return this.http.get<string>('/api/supplierPaymentController/chequeToDate');
  }

  /** POST /api/supplierPaymentController/completeApprovedAndSettledSupplierPayment */
  completeApprovedAndSettledSupplierPayment(body: SupplierPaymentControllerCompleteApprovedAndSettledSupplierPaymentRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/completeApprovedAndSettledSupplierPayment', body);
  }

  /** POST /api/supplierPaymentController/completePayment */
  completePayment(body: SupplierPaymentControllerCompletePaymentRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/completePayment', body);
  }

  /** GET /api/supplierPaymentController/currentSummaryPurchaseNetTotalValue */
  getCurrentSummaryPurchaseNetTotalValue(): Observable<number> {
    return this.http.get<number>('/api/supplierPaymentController/currentSummaryPurchaseNetTotalValue');
  }

  /** GET /api/supplierPaymentController/currentSummaryPurchaseReturnTotalValue */
  getCurrentSummaryPurchaseReturnTotalValue(): Observable<number> {
    return this.http.get<number>('/api/supplierPaymentController/currentSummaryPurchaseReturnTotalValue');
  }

  /** GET /api/supplierPaymentController/currentSummaryPurchaseTotalValue */
  getCurrentSummaryPurchaseTotalValue(): Observable<number> {
    return this.http.get<number>('/api/supplierPaymentController/currentSummaryPurchaseTotalValue');
  }

  /** GET /api/supplierPaymentController/currentSummeryBillItems */
  getCurrentSummeryBillItems(): Observable<SupplierPaymentControllerCurrentSummeryBillItemsView[]> {
    return this.http.get<SupplierPaymentControllerCurrentSummeryBillItemsView[]>('/api/supplierPaymentController/currentSummeryBillItems');
  }

  /** GET /api/supplierPaymentController/currentTotalPaymentSettledValue */
  getCurrentTotalPaymentSettledValue(): Observable<number> {
    return this.http.get<number>('/api/supplierPaymentController/currentTotalPaymentSettledValue');
  }

  /** GET /api/supplierPaymentController/currentTotalPaymentToSettleValue */
  getCurrentTotalPaymentToSettleValue(): Observable<number> {
    return this.http.get<number>('/api/supplierPaymentController/currentTotalPaymentToSettleValue');
  }

  /** GET /api/supplierPaymentController/dealorCreditAge */
  getDealorCreditAge(): Observable<SupplierPaymentControllerDealorCreditAgeView[]> {
    return this.http.get<SupplierPaymentControllerDealorCreditAgeView[]>('/api/supplierPaymentController/dealorCreditAge');
  }

  /** POST /api/supplierPaymentController/fillAllCreditBills */
  fillAllCreditBills(body: SupplierPaymentControllerFillAllCreditBillsRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillAllCreditBills', body);
  }

  /** POST /api/supplierPaymentController/fillApprovedSupplierPaymentsToComplete */
  fillApprovedSupplierPaymentsToComplete(body: SupplierPaymentControllerFillApprovedSupplierPaymentsToCompleteRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillApprovedSupplierPaymentsToComplete', body);
  }

  /** POST /api/supplierPaymentController/fillPharmacyDue */
  fillPharmacyDue(body: SupplierPaymentControllerFillPharmacyDueRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillPharmacyDue', body);
  }

  /** POST /api/supplierPaymentController/fillPharmacyDueAge */
  fillPharmacyDueAge(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillPharmacyDueAge', null);
  }

  /** POST /api/supplierPaymentController/fillPharmacyStoreDueAge */
  fillPharmacyStoreDueAge(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillPharmacyStoreDueAge', null);
  }

  /** POST /api/supplierPaymentController/fillSettledCreditBills */
  fillSettledCreditBills(body: SupplierPaymentControllerFillSettledCreditBillsRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillSettledCreditBills', body);
  }

  /** POST /api/supplierPaymentController/fillSettledCreditPharmacyBills */
  fillSettledCreditPharmacyBills(body: SupplierPaymentControllerFillSettledCreditPharmacyBillsRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillSettledCreditPharmacyBills', body);
  }

  /** POST /api/supplierPaymentController/fillSettledCreditStoreBills */
  fillSettledCreditStoreBills(body: SupplierPaymentControllerFillSettledCreditStoreBillsRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillSettledCreditStoreBills', body);
  }

  /** POST /api/supplierPaymentController/fillStoreDueAge */
  fillStoreDueAge(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillStoreDueAge', null);
  }

  /** POST /api/supplierPaymentController/fillSupplierPaymentsDone */
  fillSupplierPaymentsDone(body: SupplierPaymentControllerFillSupplierPaymentsDoneRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillSupplierPaymentsDone', body);
  }

  /** POST /api/supplierPaymentController/fillSupplierPaymentsToApprove */
  fillSupplierPaymentsToApprove(body: SupplierPaymentControllerFillSupplierPaymentsToApproveRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillSupplierPaymentsToApprove', body);
  }

  /** POST /api/supplierPaymentController/fillSupplierPaymentsToSettle */
  fillSupplierPaymentsToSettle(body: SupplierPaymentControllerFillSupplierPaymentsToSettleRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillSupplierPaymentsToSettle', body);
  }

  /** POST /api/supplierPaymentController/fillUnsettledCreditBills */
  fillUnsettledCreditBills(body: SupplierPaymentControllerFillUnsettledCreditBillsRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillUnsettledCreditBills', body);
  }

  /** POST /api/supplierPaymentController/fillUnsettledCreditPharmacyBills */
  fillUnsettledCreditPharmacyBills(body: SupplierPaymentControllerFillUnsettledCreditPharmacyBillsRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillUnsettledCreditPharmacyBills', body);
  }

  /** POST /api/supplierPaymentController/fillUnsettledCreditPharmacyReturnBills */
  fillUnsettledCreditPharmacyReturnBills(body: SupplierPaymentControllerFillUnsettledCreditPharmacyReturnBillsRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillUnsettledCreditPharmacyReturnBills', body);
  }

  /** POST /api/supplierPaymentController/fillUnsettledCreditStoreBills */
  fillUnsettledCreditStoreBills(body: SupplierPaymentControllerFillUnsettledCreditStoreBillsRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/fillUnsettledCreditStoreBills', body);
  }

  /** GET /api/supplierPaymentController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/supplierPaymentController/fromDate');
  }

  /** POST /api/supplierPaymentController/navigateToApproveSupplierPayments */
  navigateToApproveSupplierPayments(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToApproveSupplierPayments', null);
  }

  /** POST /api/supplierPaymentController/navigateToByBill */
  navigateToByBill(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToByBill', null);
  }

  /** POST /api/supplierPaymentController/navigateToByDealer */
  navigateToByDealer(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToByDealer', null);
  }

  /** POST /api/supplierPaymentController/navigateToCompleteSupplierPayments */
  navigateToCompleteSupplierPayments(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToCompleteSupplierPayments', null);
  }

  /** POST /api/supplierPaymentController/navigateToDealerDoneSearch */
  navigateToDealerDoneSearch(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToDealerDoneSearch', null);
  }

  /** POST /api/supplierPaymentController/navigateToDealerDueByAge */
  navigateToDealerDueByAge(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToDealerDueByAge', null);
  }

  /** POST /api/supplierPaymentController/navigateToDealerDueSearch */
  navigateToDealerDueSearch(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToDealerDueSearch', null);
  }

  /** POST /api/supplierPaymentController/navigateToDealerDueSearchPharmacy */
  navigateToDealerDueSearchPharmacy(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToDealerDueSearchPharmacy', null);
  }

  /** POST /api/supplierPaymentController/navigateToDealerDuehalfPaymentsSearch */
  navigateToDealerDuehalfPaymentsSearch(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToDealerDuehalfPaymentsSearch', null);
  }

  /** POST /api/supplierPaymentController/navigateToDealerPaymentBillById */
  navigateToDealerPaymentBillById(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToDealerPaymentBillById', null, { params: query(params) });
  }

  /** POST /api/supplierPaymentController/navigateToDealerPaymentIndex */
  navigateToDealerPaymentIndex(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToDealerPaymentIndex', null);
  }

  /** POST /api/supplierPaymentController/navigateToGRNPaymentApprove */
  navigateToGRNPaymentApprove(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToGRNPaymentApprove', null);
  }

  /** POST /api/supplierPaymentController/navigateToGRNPaymentApprovePharmacy */
  navigateToGRNPaymentApprovePharmacy(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToGRNPaymentApprovePharmacy', null);
  }

  /** POST /api/supplierPaymentController/navigateToGRNPaymentDoneSearch */
  navigateToGRNPaymentDoneSearch(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToGRNPaymentDoneSearch', null);
  }

  /** POST /api/supplierPaymentController/navigateToGenerateSupplierPayments */
  navigateToGenerateSupplierPayments(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToGenerateSupplierPayments', null);
  }

  /** POST /api/supplierPaymentController/navigateToGenerateSupplierReturnPayments */
  navigateToGenerateSupplierReturnPayments(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToGenerateSupplierReturnPayments', null);
  }

  /** POST /api/supplierPaymentController/navigateToListAllGrns */
  navigateToListAllGrns(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToListAllGrns', null);
  }

  /** POST /api/supplierPaymentController/navigateToPrepareSupplierPaymentForAllSelectedBills */
  navigateToPrepareSupplierPaymentForAllSelectedBills(body: SupplierPaymentControllerNavigateToPrepareSupplierPaymentForAllSelectedBillsRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToPrepareSupplierPaymentForAllSelectedBills', body);
  }

  /** POST /api/supplierPaymentController/navigateToSettleSupplierPayments */
  navigateToSettleSupplierPayments(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToSettleSupplierPayments', null);
  }

  /** POST /api/supplierPaymentController/navigateToStartSupplierPaymentOfSelectedBills */
  navigateToStartSupplierPaymentOfSelectedBills(body: SupplierPaymentControllerNavigateToStartSupplierPaymentOfSelectedBillsRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToStartSupplierPaymentOfSelectedBills', body);
  }

  /** POST /api/supplierPaymentController/navigateToSupplierPaymentDoneSearch */
  navigateToSupplierPaymentDoneSearch(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToSupplierPaymentDoneSearch', null);
  }

  /** POST /api/supplierPaymentController/navigateToViewSupplierPayments */
  navigateToViewSupplierPayments(): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/navigateToViewSupplierPayments', null);
  }

  /** GET /api/supplierPaymentController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/supplierPaymentController/netTotal');
  }

  /** GET /api/supplierPaymentController/paidAmount */
  getPaidAmount(): Observable<number> {
    return this.http.get<number>('/api/supplierPaymentController/paidAmount');
  }

  /** GET /api/supplierPaymentController/refundAmount */
  getRefundAmount(): Observable<number> {
    return this.http.get<number>('/api/supplierPaymentController/refundAmount');
  }

  /** POST /api/supplierPaymentController/settleApproveSupplierPayment */
  settleApproveSupplierPayment(body: SupplierPaymentControllerSettleApproveSupplierPaymentRequest): Observable<void> {
    return this.http.post<void>('/api/supplierPaymentController/settleApproveSupplierPayment', body);
  }

  /** GET /api/supplierPaymentController/supplierPaymentStatus */
  getSupplierPaymentStatus(): Observable<string> {
    return this.http.get<string>('/api/supplierPaymentController/supplierPaymentStatus');
  }

  /** GET /api/supplierPaymentController/supplierPaymentStatusList */
  getSupplierPaymentStatusList(): Observable<string[]> {
    return this.http.get<string[]>('/api/supplierPaymentController/supplierPaymentStatusList');
  }

  /** GET /api/supplierPaymentController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/supplierPaymentController/toDate');
  }
}
