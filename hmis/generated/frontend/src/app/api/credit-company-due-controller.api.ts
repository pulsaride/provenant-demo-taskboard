// Typed client of the REST endpoints that replace the JSF backing bean `creditCompanyDueController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CreditCompanyDueControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/creditCompanyDueController/billType */
  getBillType(): Observable<string> {
    return this.http.get<string>('/api/creditCompanyDueController/billType');
  }

  /** GET /api/creditCompanyDueController/billed */
  getBilled(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/billed');
  }

  /** POST /api/creditCompanyDueController/createAgeAccessTable */
  createAgeAccessTable(): Observable<void> {
    return this.http.post<void>('/api/creditCompanyDueController/createAgeAccessTable', null);
  }

  /** POST /api/creditCompanyDueController/createAgeTable */
  createAgeTable(): Observable<void> {
    return this.http.post<void>('/api/creditCompanyDueController/createAgeTable', null);
  }

  /** POST /api/creditCompanyDueController/createAgeTablePharmacy */
  createAgeTablePharmacy(): Observable<void> {
    return this.http.post<void>('/api/creditCompanyDueController/createAgeTablePharmacy', null);
  }

  /** GET /api/creditCompanyDueController/creditCompanyAgeTotal1 */
  getCreditCompanyAgeTotal1(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/creditCompanyAgeTotal1');
  }

  /** GET /api/creditCompanyDueController/creditCompanyAgeTotal2 */
  getCreditCompanyAgeTotal2(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/creditCompanyAgeTotal2');
  }

  /** GET /api/creditCompanyDueController/creditCompanyAgeTotal3 */
  getCreditCompanyAgeTotal3(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/creditCompanyAgeTotal3');
  }

  /** GET /api/creditCompanyDueController/creditCompanyAgeTotal4 */
  getCreditCompanyAgeTotal4(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/creditCompanyAgeTotal4');
  }

  /** GET /api/creditCompanyDueController/creditTotal */
  getCreditTotal(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/creditTotal');
  }

  /** GET /api/creditCompanyDueController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/creditCompanyDueController/dateBasis');
  }

  /** GET /api/creditCompanyDueController/dueByCompany */
  getDueByCompany(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/dueByCompany');
  }

  /** GET /api/creditCompanyDueController/finalPaidTotal */
  getFinalPaidTotal(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/finalPaidTotal');
  }

  /** GET /api/creditCompanyDueController/finalTotal */
  getFinalTotal(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/finalTotal');
  }

  /** GET /api/creditCompanyDueController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/creditCompanyDueController/fromDate');
  }

  /** GET /api/creditCompanyDueController/gopAmount */
  getGopAmount(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/gopAmount');
  }

  /** POST /api/creditCompanyDueController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/creditCompanyDueController/makeNull', null);
  }

  /** GET /api/creditCompanyDueController/paidByCompany */
  getPaidByCompany(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/paidByCompany');
  }

  /** GET /api/creditCompanyDueController/paidByPatient */
  getPaidByPatient(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/paidByPatient');
  }

  /** GET /api/creditCompanyDueController/patientDueExportTitle */
  getPatientDueExportTitle(): Observable<string> {
    return this.http.get<string>('/api/creditCompanyDueController/patientDueExportTitle');
  }

  /** GET /api/creditCompanyDueController/payableByCompany */
  getPayableByCompany(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/payableByCompany');
  }

  /** GET /api/creditCompanyDueController/payableByPatient */
  getPayableByPatient(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDueController/payableByPatient');
  }

  /** GET /api/creditCompanyDueController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/creditCompanyDueController/paymentMethod');
  }

  /** GET /api/creditCompanyDueController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/creditCompanyDueController/toDate');
  }

  /** GET /api/creditCompanyDueController/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/creditCompanyDueController/visitType');
  }
}
