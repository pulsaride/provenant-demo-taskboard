// Typed client of the REST endpoints that replace the JSF backing bean `creditSummeryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreditSummeryControllerVatTableOpdCreditView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CreditSummeryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/creditSummeryController/departmentTotalByBillWithVat */
  getDepartmentTotalByBillWithVat(): Observable<number> {
    return this.http.get<number>('/api/creditSummeryController/departmentTotalByBillWithVat');
  }

  /** GET /api/creditSummeryController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/creditSummeryController/fromDate');
  }

  /** GET /api/creditSummeryController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/creditSummeryController/toDate');
  }

  /** GET /api/creditSummeryController/totalVat */
  getTotalVat(): Observable<number> {
    return this.http.get<number>('/api/creditSummeryController/totalVat');
  }

  /** GET /api/creditSummeryController/totalVatCalculatedValue */
  getTotalVatCalculatedValue(): Observable<number> {
    return this.http.get<number>('/api/creditSummeryController/totalVatCalculatedValue');
  }

  /** GET /api/creditSummeryController/vatTableOpdCredit */
  getVatTableOpdCredit(): Observable<CreditSummeryControllerVatTableOpdCreditView[]> {
    return this.http.get<CreditSummeryControllerVatTableOpdCreditView[]>('/api/creditSummeryController/vatTableOpdCredit');
  }
}
