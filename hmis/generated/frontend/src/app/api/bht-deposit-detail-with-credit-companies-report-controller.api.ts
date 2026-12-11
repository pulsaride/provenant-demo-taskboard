// Typed client of the REST endpoints that replace the JSF backing bean `bhtDepositDetailWithCreditCompaniesReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BhtDepositDetailWithCreditCompaniesReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bhtDepositDetailWithCreditCompaniesReportController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/bhtDepositDetailWithCreditCompaniesReportController/admissionStatus');
  }

  /** GET /api/bhtDepositDetailWithCreditCompaniesReportController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/bhtDepositDetailWithCreditCompaniesReportController/dateBasis');
  }

  /** GET /api/bhtDepositDetailWithCreditCompaniesReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/bhtDepositDetailWithCreditCompaniesReportController/fromDate');
  }

  /** GET /api/bhtDepositDetailWithCreditCompaniesReportController/grandTotal */
  getGrandTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtDepositDetailWithCreditCompaniesReportController/grandTotal');
  }

  /** POST /api/bhtDepositDetailWithCreditCompaniesReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/bhtDepositDetailWithCreditCompaniesReportController/makeNull', null);
  }

  /** GET /api/bhtDepositDetailWithCreditCompaniesReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/bhtDepositDetailWithCreditCompaniesReportController/paymentMethod');
  }

  /** GET /api/bhtDepositDetailWithCreditCompaniesReportController/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/bhtDepositDetailWithCreditCompaniesReportController/reportType');
  }

  /** GET /api/bhtDepositDetailWithCreditCompaniesReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/bhtDepositDetailWithCreditCompaniesReportController/toDate');
  }

  /** GET /api/bhtDepositDetailWithCreditCompaniesReportController/usedPaymentMethods */
  getUsedPaymentMethods(): Observable<PaymentMethod[]> {
    return this.http.get<PaymentMethod[]>('/api/bhtDepositDetailWithCreditCompaniesReportController/usedPaymentMethods');
  }
}
