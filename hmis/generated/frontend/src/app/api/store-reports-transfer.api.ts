// Typed client of the REST endpoints that replace the JSF backing bean `storeReportsTransfer`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreReportsTransferCreateDepartmentIssueStoreRequest, StoreReportsTransferCreateStoreIssueCategoryReportRequest, StoreReportsTransferCreateStoreIssueReportRequest, StoreReportsTransferFillAssetTransferlistRequest, StoreReportsTransferFillDepartmentIssueByBillItemRequest, StoreReportsTransferFillDepartmentTransfersIssueByBillItemRequest, StoreReportsTransferFillDepartmentTransfersReceiveRequest, StoreReportsTransferFillDepartmentTransfersRecieveByBillRequest, StoreReportsTransferFillDepartmentUnitIssueByBillItemStoreRequest, StoreReportsTransferFillDepartmentUnitIssueByBillStoreRequest, StoreReportsTransferFillFastMovingRequest, StoreReportsTransferFillFromDepartmentUnitIssueByBillStoreRequest, StoreReportsTransferFillSlowMovingRequest, StoreReportsTransferListzView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreReportsTransferApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeReportsTransfer/createDepartmentIssueStore */
  createDepartmentIssueStore(body: StoreReportsTransferCreateDepartmentIssueStoreRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/createDepartmentIssueStore', body);
  }

  /** POST /api/storeReportsTransfer/createStoreIssueCategoryReport */
  createStoreIssueCategoryReport(body: StoreReportsTransferCreateStoreIssueCategoryReportRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/createStoreIssueCategoryReport', body);
  }

  /** POST /api/storeReportsTransfer/createStoreIssueReport */
  createStoreIssueReport(body: StoreReportsTransferCreateStoreIssueReportRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/createStoreIssueReport', body);
  }

  /** GET /api/storeReportsTransfer/discountsValue */
  getDiscountsValue(): Observable<number> {
    return this.http.get<number>('/api/storeReportsTransfer/discountsValue');
  }

  /** POST /api/storeReportsTransfer/fillAssetTransferlist */
  fillAssetTransferlist(body: StoreReportsTransferFillAssetTransferlistRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/fillAssetTransferlist', body);
  }

  /** POST /api/storeReportsTransfer/fillDepartmentIssueByBillItem */
  fillDepartmentIssueByBillItem(body: StoreReportsTransferFillDepartmentIssueByBillItemRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/fillDepartmentIssueByBillItem', body);
  }

  /** POST /api/storeReportsTransfer/fillDepartmentTransfersIssueByBillItem */
  fillDepartmentTransfersIssueByBillItem(body: StoreReportsTransferFillDepartmentTransfersIssueByBillItemRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/fillDepartmentTransfersIssueByBillItem', body);
  }

  /** POST /api/storeReportsTransfer/fillDepartmentTransfersReceive */
  fillDepartmentTransfersReceive(body: StoreReportsTransferFillDepartmentTransfersReceiveRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/fillDepartmentTransfersReceive', body);
  }

  /** POST /api/storeReportsTransfer/fillDepartmentTransfersRecieveByBill */
  fillDepartmentTransfersRecieveByBill(body: StoreReportsTransferFillDepartmentTransfersRecieveByBillRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/fillDepartmentTransfersRecieveByBill', body);
  }

  /** POST /api/storeReportsTransfer/fillDepartmentUnitIssueByBillItemStore */
  fillDepartmentUnitIssueByBillItemStore(body: StoreReportsTransferFillDepartmentUnitIssueByBillItemStoreRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/fillDepartmentUnitIssueByBillItemStore', body);
  }

  /** POST /api/storeReportsTransfer/fillDepartmentUnitIssueByBillStore */
  fillDepartmentUnitIssueByBillStore(body: StoreReportsTransferFillDepartmentUnitIssueByBillStoreRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/fillDepartmentUnitIssueByBillStore', body);
  }

  /** POST /api/storeReportsTransfer/fillFastMoving */
  fillFastMoving(body: StoreReportsTransferFillFastMovingRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/fillFastMoving', body);
  }

  /** POST /api/storeReportsTransfer/fillFromDepartmentUnitIssueByBillStore */
  fillFromDepartmentUnitIssueByBillStore(body: StoreReportsTransferFillFromDepartmentUnitIssueByBillStoreRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/fillFromDepartmentUnitIssueByBillStore', body);
  }

  /** POST /api/storeReportsTransfer/fillSlowMoving */
  fillSlowMoving(body: StoreReportsTransferFillSlowMovingRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsTransfer/fillSlowMoving', body);
  }

  /** GET /api/storeReportsTransfer/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/storeReportsTransfer/fromDate');
  }

  /** GET /api/storeReportsTransfer/listz */
  getListz(): Observable<StoreReportsTransferListzView[]> {
    return this.http.get<StoreReportsTransferListzView[]>('/api/storeReportsTransfer/listz');
  }

  /** GET /api/storeReportsTransfer/netTotalValues */
  getNetTotalValues(): Observable<number> {
    return this.http.get<number>('/api/storeReportsTransfer/netTotalValues');
  }

  /** GET /api/storeReportsTransfer/purchaseValue */
  getPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/storeReportsTransfer/purchaseValue');
  }

  /** GET /api/storeReportsTransfer/saleValue */
  getSaleValue(): Observable<number> {
    return this.http.get<number>('/api/storeReportsTransfer/saleValue');
  }

  /** GET /api/storeReportsTransfer/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/storeReportsTransfer/toDate');
  }

  /** GET /api/storeReportsTransfer/totalsValue */
  getTotalsValue(): Observable<number> {
    return this.http.get<number>('/api/storeReportsTransfer/totalsValue');
  }
}
