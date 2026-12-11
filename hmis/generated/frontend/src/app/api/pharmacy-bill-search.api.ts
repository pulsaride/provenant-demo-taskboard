// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyBillSearch`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, PharmacyBillSearchPharmacyGrnCancelRequest, PharmacyBillSearchPharmacyGrnReturnCancelRequest, PharmacyBillSearchPharmacyPoCancelRequest, PharmacyBillSearchPharmacyPoRequestCancelRequest, PharmacyBillSearchPharmacyPurchaseCancelRequest, PharmacyBillSearchPharmacyRetailCancelBillRequest, PharmacyBillSearchPharmacyRetailCancelBillWithStockRequest, PharmacyBillSearchPharmacyReturnBhtCancelRequest, PharmacyBillSearchPharmacyReturnCashCancelRequest, PharmacyBillSearchPharmacyReturnPreCancelRequest, PharmacyBillSearchPharmacyTransferIssueCancelRequest, PharmacyBillSearchPharmacyTransferIssueInpatientCancelRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyBillSearchApi {
  private readonly http = inject(HttpClient);

  /** POST /api/pharmacyBillSearch/cancelBill */
  cancelBill(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/cancelBill', body);
  }

  /** POST /api/pharmacyBillSearch/cancelInwardPharmacyRequestBill */
  cancelInwardPharmacyRequestBill(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/cancelInwardPharmacyRequestBill', body);
  }

  /** POST /api/pharmacyBillSearch/cancelPharmacyRequestIssueToBht */
  cancelPharmacyRequestIssueToBht(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/cancelPharmacyRequestIssueToBht', null);
  }

  /** POST /api/pharmacyBillSearch/cancelPharmacyTransferRequestBill */
  cancelPharmacyTransferRequestBill(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/cancelPharmacyTransferRequestBill', body);
  }

  /** POST /api/pharmacyBillSearch/cancelPoBill */
  cancelPoBill(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/cancelPoBill', body);
  }

  /** POST /api/pharmacyBillSearch/clearResultView */
  clearResultView(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/clearResultView', null);
  }

  /** GET /api/pharmacyBillSearch/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/pharmacyBillSearch/comment');
  }

  /** POST /api/pharmacyBillSearch/editBill */
  editBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/editBill', null);
  }

  /** POST /api/pharmacyBillSearch/editInwardPharmacyRequestBill */
  editInwardPharmacyRequestBill(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/editInwardPharmacyRequestBill', body);
  }

  /** GET /api/pharmacyBillSearch/emailRecipient */
  getEmailRecipient(): Observable<string> {
    return this.http.get<string>('/api/pharmacyBillSearch/emailRecipient');
  }

  /** POST /api/pharmacyBillSearch/importBill */
  importBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/importBill', null);
  }

  /** POST /api/pharmacyBillSearch/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/makeNull', null);
  }

  /** POST /api/pharmacyBillSearch/markAsChecked */
  markAsChecked(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/markAsChecked', null);
  }

  /** POST /api/pharmacyBillSearch/markAsUnChecked */
  markAsUnChecked(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/markAsUnChecked', null);
  }

  /** POST /api/pharmacyBillSearch/markInwardPharmacyRequestComplete */
  markInwardPharmacyRequestComplete(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/markInwardPharmacyRequestComplete', body);
  }

  /** POST /api/pharmacyBillSearch/navigateBackFromInwardPharmacyRequestReprint */
  navigateBackFromInwardPharmacyRequestReprint(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateBackFromInwardPharmacyRequestReprint', body);
  }

  /** POST /api/pharmacyBillSearch/navigatePharmacyReprintRetailBill */
  navigatePharmacyReprintRetailBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigatePharmacyReprintRetailBill', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToCancelPharmacyDirectIssueToInpatients */
  navigateToCancelPharmacyDirectIssueToInpatients(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToCancelPharmacyDirectIssueToInpatients', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToCancelPharmacyRetailSale */
  navigateToCancelPharmacyRetailSale(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToCancelPharmacyRetailSale', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToDirectPurchaseBillFromId */
  navigateToDirectPurchaseBillFromId(params: { id: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToDirectPurchaseBillFromId', null, { params: query(params) });
  }

  /** POST /api/pharmacyBillSearch/navigateToDirectPurchaseReturnById */
  navigateToDirectPurchaseReturnById(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToDirectPurchaseReturnById', null, { params: query(params) });
  }

  /** POST /api/pharmacyBillSearch/navigateToEditSavedDirectPurchase */
  navigateToEditSavedDirectPurchase(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToEditSavedDirectPurchase', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToEditSavedGrn */
  navigateToEditSavedGrn(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToEditSavedGrn', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToEditSavedGrnCostingNative */
  navigateToEditSavedGrnCostingNative(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToEditSavedGrnCostingNative', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToImportBillsFromJson */
  navigateToImportBillsFromJson(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToImportBillsFromJson', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToPharmacyGrnReprint */
  navigateToPharmacyGrnReprint(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToPharmacyGrnReprint', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToPharmacyGrnReturnReprintById */
  navigateToPharmacyGrnReturnReprintById(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToPharmacyGrnReturnReprintById', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToPharmacyPurchaseReprintById */
  navigateToPharmacyPurchaseReprintById(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToPharmacyPurchaseReprintById', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToPharmacyReturnWithoutTraisingById */
  navigateToPharmacyReturnWithoutTraisingById(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToPharmacyReturnWithoutTraisingById', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToPurchaseById */
  navigateToPurchaseById(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToPurchaseById', null, { params: query(params) });
  }

  /** POST /api/pharmacyBillSearch/navigateToReprintInpatientIssueForRequestsById */
  navigateToReprintInpatientIssueForRequestsById(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReprintInpatientIssueForRequestsById', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToReprintPharmacyOrderRequestById */
  navigateToReprintPharmacyOrderRequestById(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReprintPharmacyOrderRequestById', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToReprintPharmacyPurchaseOrder */
  navigateToReprintPharmacyPurchaseOrder(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReprintPharmacyPurchaseOrder', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToReprintPharmacyPurchaseOrderFromDto */
  navigateToReprintPharmacyPurchaseOrderFromDto(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReprintPharmacyPurchaseOrderFromDto', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToReprintPharmacyTransferIssue */
  navigateToReprintPharmacyTransferIssue(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReprintPharmacyTransferIssue', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToReprintPharmacyTransferIssueById */
  navigateToReprintPharmacyTransferIssueById(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReprintPharmacyTransferIssueById', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToReprintPharmacyTransferIssueByIdWithParam */
  navigateToReprintPharmacyTransferIssueByIdWithParam(params: { paramBillId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReprintPharmacyTransferIssueByIdWithParam', null, { params: query(params) });
  }

  /** POST /api/pharmacyBillSearch/navigateToReprintPharmacyTransferReceiveById */
  navigateToReprintPharmacyTransferReceiveById(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReprintPharmacyTransferReceiveById', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToReprintPharmacyWholeSaleById */
  navigateToReprintPharmacyWholeSaleById(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReprintPharmacyWholeSaleById', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToReturnGoodsAndPayment */
  navigateToReturnGoodsAndPayment(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReturnGoodsAndPayment', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToReturnItemsOnly */
  navigateToReturnItemsOnly(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReturnItemsOnly', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToReversePharmacyDirectIssueToInpatientsById */
  navigateToReversePharmacyDirectIssueToInpatientsById(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToReversePharmacyDirectIssueToInpatientsById', null, { params: query(params) });
  }

  /** POST /api/pharmacyBillSearch/navigateToSearchSalePreBill */
  navigateToSearchSalePreBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToSearchSalePreBill', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToTransferReceiveReprintById */
  navigateToTransferReceiveReprintById(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToTransferReceiveReprintById', null, { params: query(params) });
  }

  /** POST /api/pharmacyBillSearch/navigateToViewPharmacyGrn */
  navigateToViewPharmacyGrn(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToViewPharmacyGrn', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToViewPharmacyTransferIssueById */
  navigateToViewPharmacyTransferIssueById(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToViewPharmacyTransferIssueById', null);
  }

  /** POST /api/pharmacyBillSearch/navigateToViewPharmacyTransferRequestById */
  navigateToViewPharmacyTransferRequestById(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/navigateToViewPharmacyTransferRequestById', null);
  }

  /** GET /api/pharmacyBillSearch/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/pharmacyBillSearch/paymentMethod');
  }

  /** POST /api/pharmacyBillSearch/pharmacyGrnCancel */
  pharmacyGrnCancel(body: PharmacyBillSearchPharmacyGrnCancelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyGrnCancel', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyGrnReturnCancel */
  pharmacyGrnReturnCancel(body: PharmacyBillSearchPharmacyGrnReturnCancelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyGrnReturnCancel', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyPoCancel */
  pharmacyPoCancel(body: PharmacyBillSearchPharmacyPoCancelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyPoCancel', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyPoRequestCancel */
  pharmacyPoRequestCancel(body: PharmacyBillSearchPharmacyPoRequestCancelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyPoRequestCancel', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyPurchaseCancel */
  pharmacyPurchaseCancel(body: PharmacyBillSearchPharmacyPurchaseCancelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyPurchaseCancel', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyRetailCancelBill */
  pharmacyRetailCancelBill(body: PharmacyBillSearchPharmacyRetailCancelBillRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyRetailCancelBill', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyRetailCancelBillWithStock */
  pharmacyRetailCancelBillWithStock(body: PharmacyBillSearchPharmacyRetailCancelBillWithStockRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyRetailCancelBillWithStock', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyReturnBhtCancel */
  pharmacyReturnBhtCancel(body: PharmacyBillSearchPharmacyReturnBhtCancelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyReturnBhtCancel', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyReturnCashCancel */
  pharmacyReturnCashCancel(body: PharmacyBillSearchPharmacyReturnCashCancelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyReturnCashCancel', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyReturnPreCancel */
  pharmacyReturnPreCancel(body: PharmacyBillSearchPharmacyReturnPreCancelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyReturnPreCancel', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyTransferIssueCancel */
  pharmacyTransferIssueCancel(body: PharmacyBillSearchPharmacyTransferIssueCancelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyTransferIssueCancel', body);
  }

  /** POST /api/pharmacyBillSearch/pharmacyTransferIssueInpatientCancel */
  pharmacyTransferIssueInpatientCancel(body: PharmacyBillSearchPharmacyTransferIssueInpatientCancelRequest): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/pharmacyTransferIssueInpatientCancel', body);
  }

  /** POST /api/pharmacyBillSearch/prepareEmailDialog */
  prepareEmailDialog(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/prepareEmailDialog', null);
  }

  /** GET /api/pharmacyBillSearch/printBhtIssueBillWithRate */
  getPrintBhtIssueBillWithRate(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyBillSearch/printBhtIssueBillWithRate');
  }

  /** POST /api/pharmacyBillSearch/recreateModel */
  recreateModel(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/recreateModel', null);
  }

  /** GET /api/pharmacyBillSearch/reprintBhtIssueFiveFivePaper */
  getReprintBhtIssueFiveFivePaper(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyBillSearch/reprintBhtIssueFiveFivePaper');
  }

  /** GET /api/pharmacyBillSearch/reprintBhtIssuePosPaper */
  getReprintBhtIssuePosPaper(): Observable<boolean> {
    return this.http.get<boolean>('/api/pharmacyBillSearch/reprintBhtIssuePosPaper');
  }

  /** POST /api/pharmacyBillSearch/sendPurchaseOrderEmail */
  sendPurchaseOrderEmail(body: string): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/sendPurchaseOrderEmail', body);
  }

  /** POST /api/pharmacyBillSearch/toggleShowAllBillFormats */
  toggleShowAllBillFormats(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/toggleShowAllBillFormats', null);
  }

  /** POST /api/pharmacyBillSearch/viewBill */
  viewBill(): Observable<void> {
    return this.http.post<void>('/api/pharmacyBillSearch/viewBill', null);
  }
}
