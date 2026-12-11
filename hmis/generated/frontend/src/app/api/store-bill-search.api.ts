// Typed client of the REST endpoints that replace the JSF backing bean `storeBillSearch`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreBillSearchPharmacyGrnCancelRequest, StoreBillSearchPharmacyGrnReturnCancelRequest, StoreBillSearchPharmacyPoCancelRequest, StoreBillSearchPharmacyPurchaseCancelRequest, StoreBillSearchPharmacyReturnBhtCancelRequest, StoreBillSearchPharmacyTransferIssueCancelRequest, StoreBillSearchPharmacyTransferReceiveCancelRequest, StoreBillSearchStoreRetailCancelBillWithStockBhtIssueRequest, StoreBillSearchUnitCancellRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreBillSearchApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeBillSearch/calBillItemsTotal */
  calBillItemsTotal(): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/calBillItemsTotal', null);
  }

  /** POST /api/storeBillSearch/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/makeNull', null);
  }

  /** POST /api/storeBillSearch/markAsChecked */
  markAsChecked(): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/markAsChecked', null);
  }

  /** POST /api/storeBillSearch/navigateToCancelStoreDirectIssueToInpatients */
  navigateToCancelStoreDirectIssueToInpatients(): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/navigateToCancelStoreDirectIssueToInpatients', null);
  }

  /** POST /api/storeBillSearch/navigateToCancelStoreReturnDirectIssueToInpatients */
  navigateToCancelStoreReturnDirectIssueToInpatients(): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/navigateToCancelStoreReturnDirectIssueToInpatients', null);
  }

  /** POST /api/storeBillSearch/pharmacyGrnCancel */
  pharmacyGrnCancel(body: StoreBillSearchPharmacyGrnCancelRequest): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/pharmacyGrnCancel', body);
  }

  /** POST /api/storeBillSearch/pharmacyGrnReturnCancel */
  pharmacyGrnReturnCancel(body: StoreBillSearchPharmacyGrnReturnCancelRequest): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/pharmacyGrnReturnCancel', body);
  }

  /** POST /api/storeBillSearch/pharmacyPoCancel */
  pharmacyPoCancel(body: StoreBillSearchPharmacyPoCancelRequest): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/pharmacyPoCancel', body);
  }

  /** POST /api/storeBillSearch/pharmacyPurchaseCancel */
  pharmacyPurchaseCancel(body: StoreBillSearchPharmacyPurchaseCancelRequest): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/pharmacyPurchaseCancel', body);
  }

  /** POST /api/storeBillSearch/pharmacyReturnBhtCancel */
  pharmacyReturnBhtCancel(body: StoreBillSearchPharmacyReturnBhtCancelRequest): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/pharmacyReturnBhtCancel', body);
  }

  /** POST /api/storeBillSearch/pharmacyTransferIssueCancel */
  pharmacyTransferIssueCancel(body: StoreBillSearchPharmacyTransferIssueCancelRequest): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/pharmacyTransferIssueCancel', body);
  }

  /** POST /api/storeBillSearch/pharmacyTransferReceiveCancel */
  pharmacyTransferReceiveCancel(body: StoreBillSearchPharmacyTransferReceiveCancelRequest): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/pharmacyTransferReceiveCancel', body);
  }

  /** POST /api/storeBillSearch/storeRetailCancelBillWithStockBhtIssue */
  storeRetailCancelBillWithStockBhtIssue(body: StoreBillSearchStoreRetailCancelBillWithStockBhtIssueRequest): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/storeRetailCancelBillWithStockBhtIssue', body);
  }

  /** POST /api/storeBillSearch/unitCancell */
  unitCancell(body: StoreBillSearchUnitCancellRequest): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/unitCancell', body);
  }

  /** POST /api/storeBillSearch/viewBill */
  viewBill(): Observable<void> {
    return this.http.post<void>('/api/storeBillSearch/viewBill', null);
  }
}
