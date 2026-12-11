// Typed client of the REST endpoints that replace the JSF backing bean `courierController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CourierControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/courierController/navigateToCCBalanceReport */
  navigateToCCBalanceReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCBalanceReport', null);
  }

  /** POST /api/courierController/navigateToCCBillItemListReport */
  navigateToCCBillItemListReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCBillItemListReport', null);
  }

  /** POST /api/courierController/navigateToCCBillViewFormPaymentReports */
  navigateToCCBillViewFormPaymentReports(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCBillViewFormPaymentReports', null);
  }

  /** POST /api/courierController/navigateToCCBillWiseDetailReport */
  navigateToCCBillWiseDetailReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCBillWiseDetailReport', null);
  }

  /** POST /api/courierController/navigateToCCBookReport */
  navigateToCCBookReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCBookReport', null);
  }

  /** POST /api/courierController/navigateToCCBookWiseDetail */
  navigateToCCBookWiseDetail(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCBookWiseDetail', null);
  }

  /** POST /api/courierController/navigateToCCCurrentBalanceReport */
  navigateToCCCurrentBalanceReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCCurrentBalanceReport', null);
  }

  /** POST /api/courierController/navigateToCCInvestigationListReport */
  navigateToCCInvestigationListReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCInvestigationListReport', null);
  }

  /** POST /api/courierController/navigateToCCReceiptReport */
  navigateToCCReceiptReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCReceiptReport', null);
  }

  /** POST /api/courierController/navigateToCCReportsPrint */
  navigateToCCReportsPrint(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCReportsPrint', null);
  }

  /** POST /api/courierController/navigateToCCRouteAnalysisReport */
  navigateToCCRouteAnalysisReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCRouteAnalysisReport', null);
  }

  /** POST /api/courierController/navigateToCCStatementReport */
  navigateToCCStatementReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCStatementReport', null);
  }

  /** POST /api/courierController/navigateToCCWiseInvoiceListReport */
  navigateToCCWiseInvoiceListReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCWiseInvoiceListReport', null);
  }

  /** POST /api/courierController/navigateToCCWiseSummaryReport */
  navigateToCCWiseSummaryReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCCWiseSummaryReport', null);
  }

  /** POST /api/courierController/navigateToCourierCollectSamples */
  navigateToCourierCollectSamples(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCourierCollectSamples', null);
  }

  /** POST /api/courierController/navigateToCourierHandoverSamplesToLab */
  navigateToCourierHandoverSamplesToLab(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCourierHandoverSamplesToLab', null);
  }

  /** POST /api/courierController/navigateToCourierLabReportsPrint */
  navigateToCourierLabReportsPrint(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCourierLabReportsPrint', null);
  }

  /** POST /api/courierController/navigateToCourierPrintReports */
  navigateToCourierPrintReports(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCourierPrintReports', null);
  }

  /** POST /api/courierController/navigateToCourierViewCCReports */
  navigateToCourierViewCCReports(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCourierViewCCReports', null);
  }

  /** POST /api/courierController/navigateToCourierViewPaymentReports */
  navigateToCourierViewPaymentReports(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCourierViewPaymentReports', null);
  }

  /** POST /api/courierController/navigateToCourierViewReciptReports */
  navigateToCourierViewReciptReports(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCourierViewReciptReports', null);
  }

  /** POST /api/courierController/navigateToCourierViewReports */
  navigateToCourierViewReports(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCourierViewReports', null);
  }

  /** POST /api/courierController/navigateToCourierViewStatistics */
  navigateToCourierViewStatistics(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToCourierViewStatistics', null);
  }

  /** POST /api/courierController/navigateToTestWiseCountReport */
  navigateToTestWiseCountReport(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToTestWiseCountReport', null);
  }

  /** POST /api/courierController/navigateToViewReciptFromCCBillView */
  navigateToViewReciptFromCCBillView(): Observable<void> {
    return this.http.post<void>('/api/courierController/navigateToViewReciptFromCCBillView', null);
  }
}
