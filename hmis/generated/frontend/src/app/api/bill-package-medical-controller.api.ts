// Typed client of the REST endpoints that replace the JSF backing bean `billPackageMedicalController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BillPackageMedicalControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/billPackageMedicalController/billedBillTotal */
  getBilledBillTotal(): Observable<number> {
    return this.http.get<number>('/api/billPackageMedicalController/billedBillTotal');
  }

  /** GET /api/billPackageMedicalController/canceledBillTotal */
  getCanceledBillTotal(): Observable<number> {
    return this.http.get<number>('/api/billPackageMedicalController/canceledBillTotal');
  }

  /** POST /api/billPackageMedicalController/createOtherPackageBillItems */
  createOtherPackageBillItems(): Observable<void> {
    return this.http.post<void>('/api/billPackageMedicalController/createOtherPackageBillItems', null);
  }

  /** GET /api/billPackageMedicalController/frmDate */
  getFrmDate(): Observable<string> {
    return this.http.get<string>('/api/billPackageMedicalController/frmDate');
  }

  /** POST /api/billPackageMedicalController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/billPackageMedicalController/makeNull', null);
  }

  /** POST /api/billPackageMedicalController/navigateToReportOpdPackage */
  navigateToReportOpdPackage(): Observable<void> {
    return this.http.post<void>('/api/billPackageMedicalController/navigateToReportOpdPackage', null);
  }

  /** POST /api/billPackageMedicalController/navigateToReportOpdPackageBill */
  navigateToReportOpdPackageBill(): Observable<void> {
    return this.http.post<void>('/api/billPackageMedicalController/navigateToReportOpdPackageBill', null);
  }

  /** GET /api/billPackageMedicalController/refundedBillTotal */
  getRefundedBillTotal(): Observable<number> {
    return this.http.get<number>('/api/billPackageMedicalController/refundedBillTotal');
  }

  /** GET /api/billPackageMedicalController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/billPackageMedicalController/toDate');
  }

  /** GET /api/billPackageMedicalController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/billPackageMedicalController/total');
  }
}
