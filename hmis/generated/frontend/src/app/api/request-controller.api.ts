// Typed client of the REST endpoints that replace the JSF backing bean `requestController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PettyCashType, RequestControllerApprovePettyCashCancellationRequestRequest, RequestStatus, RequestType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RequestControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/requestController/approveDrawerAdjustmentRequest */
  approveDrawerAdjustmentRequest(body: string): Observable<void> {
    return this.http.post<void>('/api/requestController/approveDrawerAdjustmentRequest', body);
  }

  /** POST /api/requestController/approvePettyCashCancellationRequest */
  approvePettyCashCancellationRequest(body: RequestControllerApprovePettyCashCancellationRequestRequest): Observable<void> {
    return this.http.post<void>('/api/requestController/approvePettyCashCancellationRequest', body);
  }

  /** POST /api/requestController/approveRequest */
  approveRequest(body: string): Observable<void> {
    return this.http.post<void>('/api/requestController/approveRequest', body);
  }

  /** GET /api/requestController/bhtNo */
  getBhtNo(): Observable<string> {
    return this.http.get<string>('/api/requestController/bhtNo');
  }

  /** GET /api/requestController/billNo */
  getBillNo(): Observable<string> {
    return this.http.get<string>('/api/requestController/billNo');
  }

  /** POST /api/requestController/cancelApprovel */
  cancelApprovel(body: string): Observable<void> {
    return this.http.post<void>('/api/requestController/cancelApprovel', body);
  }

  /** POST /api/requestController/cancelRequestbyUser */
  cancelRequestbyUser(body: string): Observable<void> {
    return this.http.post<void>('/api/requestController/cancelRequestbyUser', body);
  }

  /** GET /api/requestController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/requestController/comment');
  }

  /** POST /api/requestController/createRequestForPharmacyRetailSaleReturnById */
  createRequestForPharmacyRetailSaleReturnById(params: { saleBillId: number }, body: string): Observable<void> {
    return this.http.post<void>('/api/requestController/createRequestForPharmacyRetailSaleReturnById', body, { params: query(params) });
  }

  /** POST /api/requestController/createRequestforCCBill */
  createRequestforCCBill(body: string): Observable<void> {
    return this.http.post<void>('/api/requestController/createRequestforCCBill', body);
  }

  /** POST /api/requestController/createRequestforInpatientServiceBill */
  createRequestforInpatientServiceBill(body: string): Observable<void> {
    return this.http.post<void>('/api/requestController/createRequestforInpatientServiceBill', body);
  }

  /** POST /api/requestController/createRequestforOPDBatchBill */
  createRequestforOPDBatchBill(body: string): Observable<void> {
    return this.http.post<void>('/api/requestController/createRequestforOPDBatchBill', body);
  }

  /** GET /api/requestController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/requestController/fromDate');
  }

  /** POST /api/requestController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/requestController/makeNull', null);
  }

  /** POST /api/requestController/navigateToBackSearchBillList */
  navigateToBackSearchBillList(): Observable<void> {
    return this.http.post<void>('/api/requestController/navigateToBackSearchBillList', null);
  }

  /** POST /api/requestController/navigateToBackSearchRequest */
  navigateToBackSearchRequest(body: string): Observable<void> {
    return this.http.post<void>('/api/requestController/navigateToBackSearchRequest', body);
  }

  /** POST /api/requestController/navigateToPendingPettyCashRequests */
  navigateToPendingPettyCashRequests(): Observable<void> {
    return this.http.post<void>('/api/requestController/navigateToPendingPettyCashRequests', null);
  }

  /** POST /api/requestController/navigateToSearchRequest */
  navigateToSearchRequest(): Observable<void> {
    return this.http.post<void>('/api/requestController/navigateToSearchRequest', null);
  }

  /** GET /api/requestController/pendingPettyCashApprovalCount */
  getPendingPettyCashApprovalCount(): Observable<number> {
    return this.http.get<number>('/api/requestController/pendingPettyCashApprovalCount');
  }

  /** GET /api/requestController/pettyCashFinancialYear */
  getPettyCashFinancialYear(): Observable<string> {
    return this.http.get<string>('/api/requestController/pettyCashFinancialYear');
  }

  /** GET /api/requestController/pettyCashPayeeType */
  getPettyCashPayeeType(): Observable<PettyCashType> {
    return this.http.get<PettyCashType>('/api/requestController/pettyCashPayeeType');
  }

  /** GET /api/requestController/pettyCashReceiptNo */
  getPettyCashReceiptNo(): Observable<string> {
    return this.http.get<string>('/api/requestController/pettyCashReceiptNo');
  }

  /** POST /api/requestController/rejectRequest */
  rejectRequest(body: string): Observable<void> {
    return this.http.post<void>('/api/requestController/rejectRequest', body);
  }

  /** GET /api/requestController/requestNo */
  getRequestNo(): Observable<string> {
    return this.http.get<string>('/api/requestController/requestNo');
  }

  /** GET /api/requestController/requestType */
  getRequestType(): Observable<RequestType> {
    return this.http.get<RequestType>('/api/requestController/requestType');
  }

  /** GET /api/requestController/status */
  getStatus(): Observable<RequestStatus> {
    return this.http.get<RequestStatus>('/api/requestController/status');
  }

  /** GET /api/requestController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/requestController/toDate');
  }

  /** GET /api/requestController/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/requestController/visitType');
  }
}
