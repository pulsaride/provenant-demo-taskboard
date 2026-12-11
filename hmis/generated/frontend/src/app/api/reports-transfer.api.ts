// Typed client of the REST endpoints that replace the JSF backing bean `reportsTransfer`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillType, PaymentMethod, ReportsTransferCreateDepartmentIssueRequest, ReportsTransferDisposalIssueBillDtosView, ReportsTransferDisposalIssueBillItemDtosView, ReportsTransferFillDepartmentTransfersIssueByBillEntityRequest, ReportsTransferFillDepartmentTransfersReceiveRequest, ReportsTransferFillDepartmentUnitIssueByBillRequest, ReportsTransferFillFastMovingRequest, ReportsTransferFillItemCountsBhtStoreRequest, ReportsTransferFillItemCountsStoreRequest, ReportsTransferFillSlowMovingRequest, ReportsTransferFillTheaterTransfersReceiveWithBHTIssueRequest, ReportsTransferListzView, ReportsTransferTransferIssueBillItemDtosView, ReportsTransferTransferListView, ReportsTransferTransferReceiveBillItemDtosView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReportsTransferApi {
  private readonly http = inject(HttpClient);

  /** GET /api/reportsTransfer/billTypes */
  getBillTypes(): Observable<BillType[]> {
    return this.http.get<BillType[]>('/api/reportsTransfer/billTypes');
  }

  /** GET /api/reportsTransfer/costValue */
  getCostValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/costValue');
  }

  /** POST /api/reportsTransfer/createDepartmentIssue */
  createDepartmentIssue(body: ReportsTransferCreateDepartmentIssueRequest): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/createDepartmentIssue', body);
  }

  /** GET /api/reportsTransfer/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/reportsTransfer/dateBasis');
  }

  /** GET /api/reportsTransfer/discountsValue */
  getDiscountsValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/discountsValue');
  }

  /** GET /api/reportsTransfer/disposalIssueBillDtos */
  getDisposalIssueBillDtos(): Observable<ReportsTransferDisposalIssueBillDtosView[]> {
    return this.http.get<ReportsTransferDisposalIssueBillDtosView[]>('/api/reportsTransfer/disposalIssueBillDtos');
  }

  /** GET /api/reportsTransfer/disposalIssueBillItemDtos */
  getDisposalIssueBillItemDtos(): Observable<ReportsTransferDisposalIssueBillItemDtosView[]> {
    return this.http.get<ReportsTransferDisposalIssueBillItemDtosView[]>('/api/reportsTransfer/disposalIssueBillItemDtos');
  }

  /** POST /api/reportsTransfer/fillDepartmentTransfersIssueByBillEntity */
  fillDepartmentTransfersIssueByBillEntity(body: ReportsTransferFillDepartmentTransfersIssueByBillEntityRequest): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/fillDepartmentTransfersIssueByBillEntity', body);
  }

  /** POST /api/reportsTransfer/fillDepartmentTransfersReceive */
  fillDepartmentTransfersReceive(body: ReportsTransferFillDepartmentTransfersReceiveRequest): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/fillDepartmentTransfersReceive', body);
  }

  /** POST /api/reportsTransfer/fillDepartmentUnitIssueByBill */
  fillDepartmentUnitIssueByBill(body: ReportsTransferFillDepartmentUnitIssueByBillRequest): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/fillDepartmentUnitIssueByBill', body);
  }

  /** POST /api/reportsTransfer/fillFastMoving */
  fillFastMoving(body: ReportsTransferFillFastMovingRequest): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/fillFastMoving', body);
  }

  /** POST /api/reportsTransfer/fillItemCountsBhtStore */
  fillItemCountsBhtStore(body: ReportsTransferFillItemCountsBhtStoreRequest): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/fillItemCountsBhtStore', body);
  }

  /** POST /api/reportsTransfer/fillItemCountsStore */
  fillItemCountsStore(body: ReportsTransferFillItemCountsStoreRequest): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/fillItemCountsStore', body);
  }

  /** POST /api/reportsTransfer/fillSlowMoving */
  fillSlowMoving(body: ReportsTransferFillSlowMovingRequest): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/fillSlowMoving', body);
  }

  /** POST /api/reportsTransfer/fillTheaterTransfersReceiveWithBHTIssue */
  fillTheaterTransfersReceiveWithBHTIssue(body: ReportsTransferFillTheaterTransfersReceiveWithBHTIssueRequest): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/fillTheaterTransfersReceiveWithBHTIssue', body);
  }

  /** GET /api/reportsTransfer/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/reportsTransfer/fromDate');
  }

  /** GET /api/reportsTransfer/listz */
  getListz(): Observable<ReportsTransferListzView[]> {
    return this.http.get<ReportsTransferListzView[]>('/api/reportsTransfer/listz');
  }

  /** GET /api/reportsTransfer/marginValue */
  getMarginValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/marginValue');
  }

  /** POST /api/reportsTransfer/navigateBackFromBillPreview */
  navigateBackFromBillPreview(): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/navigateBackFromBillPreview', null);
  }

  /** POST /api/reportsTransfer/navigateBackToTransferIssueByBill */
  navigateBackToTransferIssueByBill(): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/navigateBackToTransferIssueByBill', null);
  }

  /** POST /api/reportsTransfer/navigateToPharmacyTransferReports */
  navigateToPharmacyTransferReports(): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/navigateToPharmacyTransferReports', null);
  }

  /** POST /api/reportsTransfer/navigateToTransferIssueByBill */
  navigateToTransferIssueByBill(): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/navigateToTransferIssueByBill', null);
  }

  /** POST /api/reportsTransfer/navigateToTransferIssueByBillItem */
  navigateToTransferIssueByBillItem(): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/navigateToTransferIssueByBillItem', null);
  }

  /** POST /api/reportsTransfer/navigateToTransferIssueByBillSummary */
  navigateToTransferIssueByBillSummary(): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/navigateToTransferIssueByBillSummary', null);
  }

  /** POST /api/reportsTransfer/navigateToTransferReceiveByBill */
  navigateToTransferReceiveByBill(): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/navigateToTransferReceiveByBill', null);
  }

  /** POST /api/reportsTransfer/navigateToTransferReceiveByBillItem */
  navigateToTransferReceiveByBillItem(): Observable<void> {
    return this.http.post<void>('/api/reportsTransfer/navigateToTransferReceiveByBillItem', null);
  }

  /** GET /api/reportsTransfer/netTotalCostValues */
  getNetTotalCostValues(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/netTotalCostValues');
  }

  /** GET /api/reportsTransfer/netTotalPurchaseValues */
  getNetTotalPurchaseValues(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/netTotalPurchaseValues');
  }

  /** GET /api/reportsTransfer/netTotalSaleValues */
  getNetTotalSaleValues(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/netTotalSaleValues');
  }

  /** GET /api/reportsTransfer/netTotalValues */
  getNetTotalValues(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/netTotalValues');
  }

  /** GET /api/reportsTransfer/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/reportsTransfer/paymentMethod');
  }

  /** GET /api/reportsTransfer/purchaseValue */
  getPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/purchaseValue');
  }

  /** GET /api/reportsTransfer/qoh */
  getQoh(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/qoh');
  }

  /** GET /api/reportsTransfer/retailValue */
  getRetailValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/retailValue');
  }

  /** GET /api/reportsTransfer/saleValue */
  getSaleValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/saleValue');
  }

  /** GET /api/reportsTransfer/stockPurchaseValue */
  getStockPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/stockPurchaseValue');
  }

  /** GET /api/reportsTransfer/stockSaleValue */
  getStockSaleValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/stockSaleValue');
  }

  /** GET /api/reportsTransfer/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/reportsTransfer/toDate');
  }

  /** GET /api/reportsTransfer/totalBHTIssueQty */
  getTotalBHTIssueQty(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/totalBHTIssueQty');
  }

  /** GET /api/reportsTransfer/totalBHTIssueValue */
  getTotalBHTIssueValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/totalBHTIssueValue');
  }

  /** GET /api/reportsTransfer/totalIssueQty */
  getTotalIssueQty(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/totalIssueQty');
  }

  /** GET /api/reportsTransfer/totalIssueValue */
  getTotalIssueValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/totalIssueValue');
  }

  /** GET /api/reportsTransfer/totalsValue */
  getTotalsValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/totalsValue');
  }

  /** GET /api/reportsTransfer/transferIssueBillItemDtos */
  getTransferIssueBillItemDtos(): Observable<ReportsTransferTransferIssueBillItemDtosView[]> {
    return this.http.get<ReportsTransferTransferIssueBillItemDtosView[]>('/api/reportsTransfer/transferIssueBillItemDtos');
  }

  /** GET /api/reportsTransfer/transferList */
  getTransferList(): Observable<ReportsTransferTransferListView[]> {
    return this.http.get<ReportsTransferTransferListView[]>('/api/reportsTransfer/transferList');
  }

  /** GET /api/reportsTransfer/transferReceiveBillItemDtos */
  getTransferReceiveBillItemDtos(): Observable<ReportsTransferTransferReceiveBillItemDtosView[]> {
    return this.http.get<ReportsTransferTransferReceiveBillItemDtosView[]>('/api/reportsTransfer/transferReceiveBillItemDtos');
  }

  /** GET /api/reportsTransfer/transferValue */
  getTransferValue(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/transferValue');
  }

  /** GET /api/reportsTransfer/valueOfQOH */
  getValueOfQOH(): Observable<number> {
    return this.http.get<number>('/api/reportsTransfer/valueOfQOH');
  }
}
