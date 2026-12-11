// Typed client of the REST endpoints that replace the JSF backing bean `creditCompanyDebtorGroupedReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CreditCompanyDebtorGroupedReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/creditCompanyDebtorGroupedReportController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/creditCompanyDebtorGroupedReportController/dateBasis');
  }

  /** GET /api/creditCompanyDebtorGroupedReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/creditCompanyDebtorGroupedReportController/fromDate');
  }

  /** GET /api/creditCompanyDebtorGroupedReportController/grandBillTotal */
  getGrandBillTotal(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDebtorGroupedReportController/grandBillTotal');
  }

  /** GET /api/creditCompanyDebtorGroupedReportController/grandOutstandingTotal */
  getGrandOutstandingTotal(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDebtorGroupedReportController/grandOutstandingTotal');
  }

  /** GET /api/creditCompanyDebtorGroupedReportController/grandPaidTotal */
  getGrandPaidTotal(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDebtorGroupedReportController/grandPaidTotal');
  }

  /** GET /api/creditCompanyDebtorGroupedReportController/grandSettledByCompany */
  getGrandSettledByCompany(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDebtorGroupedReportController/grandSettledByCompany');
  }

  /** GET /api/creditCompanyDebtorGroupedReportController/grandSettledByPatient */
  getGrandSettledByPatient(): Observable<number> {
    return this.http.get<number>('/api/creditCompanyDebtorGroupedReportController/grandSettledByPatient');
  }

  /** POST /api/creditCompanyDebtorGroupedReportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/creditCompanyDebtorGroupedReportController/makeNull', null);
  }

  /** GET /api/creditCompanyDebtorGroupedReportController/outstandingOnly */
  getOutstandingOnly(): Observable<boolean> {
    return this.http.get<boolean>('/api/creditCompanyDebtorGroupedReportController/outstandingOnly');
  }

  /** GET /api/creditCompanyDebtorGroupedReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/creditCompanyDebtorGroupedReportController/paymentMethod');
  }

  /** GET /api/creditCompanyDebtorGroupedReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/creditCompanyDebtorGroupedReportController/toDate');
  }
}
