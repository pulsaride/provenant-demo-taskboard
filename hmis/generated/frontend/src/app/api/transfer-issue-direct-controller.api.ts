// Typed client of the REST endpoints that replace the JSF backing bean `transferIssueDirectController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TransferIssueDirectControllerRecentToDepartmentsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TransferIssueDirectControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/transferIssueDirectController/billItemValue */
  getBillItemValue(): Observable<number> {
    return this.http.get<number>('/api/transferIssueDirectController/billItemValue');
  }

  /** POST /api/transferIssueDirectController/calculateCurrentBillItemValue */
  calculateCurrentBillItemValue(body: number): Observable<void> {
    return this.http.post<void>('/api/transferIssueDirectController/calculateCurrentBillItemValue', body);
  }

  /** POST /api/transferIssueDirectController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/transferIssueDirectController/makeNull', null);
  }

  /** POST /api/transferIssueDirectController/navigateToDirectPharmacyIssue */
  navigateToDirectPharmacyIssue(): Observable<void> {
    return this.http.post<void>('/api/transferIssueDirectController/navigateToDirectPharmacyIssue', null);
  }

  /** GET /api/transferIssueDirectController/qty */
  getQty(): Observable<number> {
    return this.http.get<number>('/api/transferIssueDirectController/qty');
  }

  /** GET /api/transferIssueDirectController/recentToDepartments */
  getRecentToDepartments(): Observable<TransferIssueDirectControllerRecentToDepartmentsView[]> {
    return this.http.get<TransferIssueDirectControllerRecentToDepartmentsView[]>('/api/transferIssueDirectController/recentToDepartments');
  }

  /** GET /api/transferIssueDirectController/transferRate */
  getTransferRate(): Observable<number> {
    return this.http.get<number>('/api/transferIssueDirectController/transferRate');
  }
}
