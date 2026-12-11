// Typed client of the REST endpoints that replace the JSF backing bean `miscellaneousStaffFeeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MiscellaneousStaffFeeControllerCurrentBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MiscellaneousStaffFeeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/miscellaneousStaffFeeController/clearCurrentEntry */
  clearCurrentEntry(): Observable<void> {
    return this.http.post<void>('/api/miscellaneousStaffFeeController/clearCurrentEntry', null);
  }

  /** POST /api/miscellaneousStaffFeeController/clearForm */
  clearForm(): Observable<void> {
    return this.http.post<void>('/api/miscellaneousStaffFeeController/clearForm', null);
  }

  /** GET /api/miscellaneousStaffFeeController/currentBill */
  getCurrentBill(): Observable<MiscellaneousStaffFeeControllerCurrentBillView> {
    return this.http.get<MiscellaneousStaffFeeControllerCurrentBillView>('/api/miscellaneousStaffFeeController/currentBill');
  }

  /** GET /api/miscellaneousStaffFeeController/feeAmount */
  getFeeAmount(): Observable<number> {
    return this.http.get<number>('/api/miscellaneousStaffFeeController/feeAmount');
  }

  /** GET /api/miscellaneousStaffFeeController/feeDescription */
  getFeeDescription(): Observable<string> {
    return this.http.get<string>('/api/miscellaneousStaffFeeController/feeDescription');
  }

  /** POST /api/miscellaneousStaffFeeController/finalizeBill */
  finalizeBill(): Observable<void> {
    return this.http.post<void>('/api/miscellaneousStaffFeeController/finalizeBill', null);
  }

  /** GET /api/miscellaneousStaffFeeController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/miscellaneousStaffFeeController/fromDate');
  }

  /** POST /api/miscellaneousStaffFeeController/navigateToMiscellaneousBillReport */
  navigateToMiscellaneousBillReport(): Observable<void> {
    return this.http.post<void>('/api/miscellaneousStaffFeeController/navigateToMiscellaneousBillReport', null);
  }

  /** POST /api/miscellaneousStaffFeeController/navigateToMiscellaneousFeeReport */
  navigateToMiscellaneousFeeReport(): Observable<void> {
    return this.http.post<void>('/api/miscellaneousStaffFeeController/navigateToMiscellaneousFeeReport', null);
  }

  /** GET /api/miscellaneousStaffFeeController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/miscellaneousStaffFeeController/toDate');
  }

  /** GET /api/miscellaneousStaffFeeController/totalAmount */
  getTotalAmount(): Observable<number> {
    return this.http.get<number>('/api/miscellaneousStaffFeeController/totalAmount');
  }
}
