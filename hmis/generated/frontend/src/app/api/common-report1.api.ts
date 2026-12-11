// Typed client of the REST endpoints that replace the JSF backing bean `commonReport1`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommonReport1CreateGRNBillItemForAssetRequest, CommonReport1CreateOpdBillListRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CommonReport1Api {
  private readonly http = inject(HttpClient);

  /** GET /api/commonReport1/biledBillsTotal */
  getBiledBillsTotal(): Observable<number> {
    return this.http.get<number>('/api/commonReport1/biledBillsTotal');
  }

  /** GET /api/commonReport1/cancelBillsTotal */
  getCancelBillsTotal(): Observable<number> {
    return this.http.get<number>('/api/commonReport1/cancelBillsTotal');
  }

  /** POST /api/commonReport1/createGRNBillItemForAsset */
  createGRNBillItemForAsset(body: CommonReport1CreateGRNBillItemForAssetRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport1/createGRNBillItemForAsset', body);
  }

  /** POST /api/commonReport1/createOpdBillList */
  createOpdBillList(body: CommonReport1CreateOpdBillListRequest): Observable<void> {
    return this.http.post<void>('/api/commonReport1/createOpdBillList', body);
  }

  /** GET /api/commonReport1/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/commonReport1/discount');
  }

  /** GET /api/commonReport1/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/commonReport1/fromDate');
  }

  /** GET /api/commonReport1/onlyOPD */
  getOnlyOPD(): Observable<boolean> {
    return this.http.get<boolean>('/api/commonReport1/onlyOPD');
  }

  /** GET /api/commonReport1/radio */
  getRadio(): Observable<string> {
    return this.http.get<string>('/api/commonReport1/radio');
  }

  /** GET /api/commonReport1/refundBillsTotal */
  getRefundBillsTotal(): Observable<number> {
    return this.http.get<number>('/api/commonReport1/refundBillsTotal');
  }

  /** GET /api/commonReport1/staffTotal */
  getStaffTotal(): Observable<number> {
    return this.http.get<number>('/api/commonReport1/staffTotal');
  }

  /** GET /api/commonReport1/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/commonReport1/toDate');
  }

  /** GET /api/commonReport1/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/commonReport1/total');
  }

  /** GET /api/commonReport1/vat */
  getVat(): Observable<number> {
    return this.http.get<number>('/api/commonReport1/vat');
  }
}
