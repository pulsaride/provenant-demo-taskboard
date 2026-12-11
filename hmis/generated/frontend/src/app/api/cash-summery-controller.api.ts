// Typed client of the REST endpoints that replace the JSF backing bean `cashSummeryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CashSummeryControllerBankingDataView, CashSummeryControllerCollections2HosView, CashSummeryControllerCollections2View, CashSummeryControllerCollectionsView, CashSummeryControllerFinalSummeryView, CashSummeryControllerMakeNullRequest, CashSummeryControllerSummerizeTableAfterView, CashSummeryControllerSummerizeTableView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CashSummeryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/cashSummeryController/bankingData */
  getBankingData(): Observable<CashSummeryControllerBankingDataView[]> {
    return this.http.get<CashSummeryControllerBankingDataView[]>('/api/cashSummeryController/bankingData');
  }

  /** GET /api/cashSummeryController/categoryTotal */
  getCategoryTotal(): Observable<number> {
    return this.http.get<number>('/api/cashSummeryController/categoryTotal');
  }

  /** GET /api/cashSummeryController/collections */
  getCollections(): Observable<CashSummeryControllerCollectionsView[]> {
    return this.http.get<CashSummeryControllerCollectionsView[]>('/api/cashSummeryController/collections');
  }

  /** GET /api/cashSummeryController/collections2 */
  getCollections2(): Observable<CashSummeryControllerCollections2View[]> {
    return this.http.get<CashSummeryControllerCollections2View[]>('/api/cashSummeryController/collections2');
  }

  /** GET /api/cashSummeryController/collections2Hos */
  getCollections2Hos(): Observable<CashSummeryControllerCollections2HosView[]> {
    return this.http.get<CashSummeryControllerCollections2HosView[]>('/api/cashSummeryController/collections2Hos');
  }

  /** GET /api/cashSummeryController/departmentTotal */
  getDepartmentTotal(): Observable<number> {
    return this.http.get<number>('/api/cashSummeryController/departmentTotal');
  }

  /** GET /api/cashSummeryController/finalSummery */
  getFinalSummery(): Observable<CashSummeryControllerFinalSummeryView[]> {
    return this.http.get<CashSummeryControllerFinalSummeryView[]>('/api/cashSummeryController/finalSummery');
  }

  /** GET /api/cashSummeryController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/cashSummeryController/fromDate');
  }

  /** POST /api/cashSummeryController/makeNull */
  makeNull(body: CashSummeryControllerMakeNullRequest): Observable<void> {
    return this.http.post<void>('/api/cashSummeryController/makeNull', body);
  }

  /** GET /api/cashSummeryController/opdHospitalTotal */
  getOpdHospitalTotal(): Observable<number> {
    return this.http.get<number>('/api/cashSummeryController/opdHospitalTotal');
  }

  /** GET /api/cashSummeryController/summerizeTable */
  getSummerizeTable(): Observable<CashSummeryControllerSummerizeTableView[]> {
    return this.http.get<CashSummeryControllerSummerizeTableView[]>('/api/cashSummeryController/summerizeTable');
  }

  /** GET /api/cashSummeryController/summerizeTableAfter */
  getSummerizeTableAfter(): Observable<CashSummeryControllerSummerizeTableAfterView[]> {
    return this.http.get<CashSummeryControllerSummerizeTableAfterView[]>('/api/cashSummeryController/summerizeTableAfter');
  }

  /** GET /api/cashSummeryController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/cashSummeryController/toDate');
  }
}
