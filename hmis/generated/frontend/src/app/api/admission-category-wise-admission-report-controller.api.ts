// Typed client of the REST endpoints that replace the JSF backing bean `admissionCategoryWiseAdmissionReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView, AdmissionStatus, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AdmissionCategoryWiseAdmissionReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/admissionCategoryWiseAdmissionReportController/admissionCategoryWiseAdmissionList */
  getAdmissionCategoryWiseAdmissionList(): Observable<AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView[]> {
    return this.http.get<AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView[]>('/api/admissionCategoryWiseAdmissionReportController/admissionCategoryWiseAdmissionList');
  }

  /** GET /api/admissionCategoryWiseAdmissionReportController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/admissionCategoryWiseAdmissionReportController/admissionStatus');
  }

  /** GET /api/admissionCategoryWiseAdmissionReportController/dischargeFromDate */
  getDischargeFromDate(): Observable<string> {
    return this.http.get<string>('/api/admissionCategoryWiseAdmissionReportController/dischargeFromDate');
  }

  /** GET /api/admissionCategoryWiseAdmissionReportController/dischargeToDate */
  getDischargeToDate(): Observable<string> {
    return this.http.get<string>('/api/admissionCategoryWiseAdmissionReportController/dischargeToDate');
  }

  /** GET /api/admissionCategoryWiseAdmissionReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/admissionCategoryWiseAdmissionReportController/fromDate');
  }

  /** GET /api/admissionCategoryWiseAdmissionReportController/invoiceApprovedFromDate */
  getInvoiceApprovedFromDate(): Observable<string> {
    return this.http.get<string>('/api/admissionCategoryWiseAdmissionReportController/invoiceApprovedFromDate');
  }

  /** GET /api/admissionCategoryWiseAdmissionReportController/invoiceApprovedToDate */
  getInvoiceApprovedToDate(): Observable<string> {
    return this.http.get<string>('/api/admissionCategoryWiseAdmissionReportController/invoiceApprovedToDate');
  }

  /** GET /api/admissionCategoryWiseAdmissionReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/admissionCategoryWiseAdmissionReportController/paymentMethod');
  }

  /** GET /api/admissionCategoryWiseAdmissionReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/admissionCategoryWiseAdmissionReportController/toDate');
  }
}
