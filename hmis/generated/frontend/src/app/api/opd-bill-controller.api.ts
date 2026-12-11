// Typed client of the REST endpoints that replace the JSF backing bean `opdBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Priority } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/opdBillController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/opdBillController/comment');
  }

  /** GET /api/opdBillController/currentBillItemPriority */
  getCurrentBillItemPriority(): Observable<Priority> {
    return this.http.get<Priority>('/api/opdBillController/currentBillItemPriority');
  }

  /** GET /api/opdBillController/currentBillItemQty */
  getCurrentBillItemQty(): Observable<number> {
    return this.http.get<number>('/api/opdBillController/currentBillItemQty');
  }

  /** GET /api/opdBillController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/opdBillController/discount');
  }

  /** GET /api/opdBillController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/opdBillController/fromDate');
  }

  /** GET /api/opdBillController/indication */
  getIndication(): Observable<string> {
    return this.http.get<string>('/api/opdBillController/indication');
  }

  /** GET /api/opdBillController/localNumber */
  getLocalNumber(): Observable<string> {
    return this.http.get<string>('/api/opdBillController/localNumber');
  }

  /** POST /api/opdBillController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/opdBillController/makeNull', null);
  }

  /** POST /api/opdBillController/navigateToNewInwardServiceBill */
  navigateToNewInwardServiceBill(): Observable<void> {
    return this.http.post<void>('/api/opdBillController/navigateToNewInwardServiceBill', null);
  }

  /** POST /api/opdBillController/navigateToNewOpdBillFromToken */
  navigateToNewOpdBillFromToken(): Observable<void> {
    return this.http.post<void>('/api/opdBillController/navigateToNewOpdBillFromToken', null);
  }

  /** POST /api/opdBillController/navigateToOpdAnalyticsIndex */
  navigateToOpdAnalyticsIndex(): Observable<void> {
    return this.http.post<void>('/api/opdBillController/navigateToOpdAnalyticsIndex', null);
  }

  /** POST /api/opdBillController/navigateToOpdBatchBillList */
  navigateToOpdBatchBillList(): Observable<void> {
    return this.http.post<void>('/api/opdBillController/navigateToOpdBatchBillList', null);
  }

  /** POST /api/opdBillController/navigateToOpdBillItemList */
  navigateToOpdBillItemList(): Observable<void> {
    return this.http.post<void>('/api/opdBillController/navigateToOpdBillItemList', null);
  }

  /** POST /api/opdBillController/navigateToOpdBillList */
  navigateToOpdBillList(): Observable<void> {
    return this.http.post<void>('/api/opdBillController/navigateToOpdBillList', null);
  }

  /** POST /api/opdBillController/navigateToOpdBillPayments */
  navigateToOpdBillPayments(): Observable<void> {
    return this.http.post<void>('/api/opdBillController/navigateToOpdBillPayments', null);
  }

  /** POST /api/opdBillController/navigateToOpdCancellationBillList */
  navigateToOpdCancellationBillList(): Observable<void> {
    return this.http.post<void>('/api/opdBillController/navigateToOpdCancellationBillList', null);
  }

  /** POST /api/opdBillController/navigateToViewOpdBatchBill */
  navigateToViewOpdBatchBill(): Observable<void> {
    return this.http.post<void>('/api/opdBillController/navigateToViewOpdBatchBill', null);
  }

  /** GET /api/opdBillController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/opdBillController/netTotal');
  }

  /** GET /api/opdBillController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/opdBillController/patientDetailsEditable');
  }

  /** GET /api/opdBillController/sessionDate */
  getSessionDate(): Observable<string> {
    return this.http.get<string>('/api/opdBillController/sessionDate');
  }

  /** GET /api/opdBillController/sex */
  getSex(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/opdBillController/sex');
  }

  /** GET /api/opdBillController/strTenderedValue */
  getStrTenderedValue(): Observable<string> {
    return this.http.get<string>('/api/opdBillController/strTenderedValue');
  }

  /** GET /api/opdBillController/title */
  getTitle(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/opdBillController/title');
  }

  /** GET /api/opdBillController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/opdBillController/toDate');
  }

  /** GET /api/opdBillController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/opdBillController/total');
  }

  /** GET /api/opdBillController/totalHospitalFee */
  getTotalHospitalFee(): Observable<number> {
    return this.http.get<number>('/api/opdBillController/totalHospitalFee');
  }

  /** GET /api/opdBillController/totalSaffFee */
  getTotalSaffFee(): Observable<number> {
    return this.http.get<number>('/api/opdBillController/totalSaffFee');
  }

  /** GET /api/opdBillController/vat */
  getVat(): Observable<number> {
    return this.http.get<number>('/api/opdBillController/vat');
  }
}
