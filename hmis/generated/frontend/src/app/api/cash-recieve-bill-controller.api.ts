// Typed client of the REST endpoints that replace the JSF backing bean `cashRecieveBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CashRecieveBillControllerBhtCreditCompaniesView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CashRecieveBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/cashRecieveBillController/bhtCreditCompanies */
  getBhtCreditCompanies(): Observable<CashRecieveBillControllerBhtCreditCompaniesView[]> {
    return this.http.get<CashRecieveBillControllerBhtCreditCompaniesView[]>('/api/cashRecieveBillController/bhtCreditCompanies');
  }

  /** GET /api/cashRecieveBillController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/cashRecieveBillController/comment');
  }

  /** GET /api/cashRecieveBillController/inwardCCFromDate */
  getInwardCCFromDate(): Observable<string> {
    return this.http.get<string>('/api/cashRecieveBillController/inwardCCFromDate');
  }

  /** GET /api/cashRecieveBillController/inwardCCToDate */
  getInwardCCToDate(): Observable<string> {
    return this.http.get<string>('/api/cashRecieveBillController/inwardCCToDate');
  }

  /** POST /api/cashRecieveBillController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/cashRecieveBillController/makeNull', null);
  }

  /** POST /api/cashRecieveBillController/navigateToCancelOpdBill */
  navigateToCancelOpdBill(): Observable<void> {
    return this.http.post<void>('/api/cashRecieveBillController/navigateToCancelOpdBill', null);
  }

  /** POST /api/cashRecieveBillController/navigateToCreditCompanyBillInward */
  navigateToCreditCompanyBillInward(): Observable<void> {
    return this.http.post<void>('/api/cashRecieveBillController/navigateToCreditCompanyBillInward', null);
  }

  /** POST /api/cashRecieveBillController/navigateToCreditCompanyBillPaymentInward */
  navigateToCreditCompanyBillPaymentInward(): Observable<void> {
    return this.http.post<void>('/api/cashRecieveBillController/navigateToCreditCompanyBillPaymentInward', null);
  }

  /** GET /api/cashRecieveBillController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/cashRecieveBillController/paymentMethod');
  }
}
