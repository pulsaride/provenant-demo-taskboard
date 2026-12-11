// Typed client of the REST endpoints that replace the JSF backing bean `inwardProfessionalFeeSummaryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardProfessionalFeeSummaryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardProfessionalFeeSummaryController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/inwardProfessionalFeeSummaryController/admissionStatus');
  }

  /** GET /api/inwardProfessionalFeeSummaryController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/inwardProfessionalFeeSummaryController/dateBasis');
  }

  /** GET /api/inwardProfessionalFeeSummaryController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardProfessionalFeeSummaryController/fromDate');
  }

  /** GET /api/inwardProfessionalFeeSummaryController/grandTotalNet */
  getGrandTotalNet(): Observable<number> {
    return this.http.get<number>('/api/inwardProfessionalFeeSummaryController/grandTotalNet');
  }

  /** GET /api/inwardProfessionalFeeSummaryController/grandTotalOtherFee */
  getGrandTotalOtherFee(): Observable<number> {
    return this.http.get<number>('/api/inwardProfessionalFeeSummaryController/grandTotalOtherFee');
  }

  /** GET /api/inwardProfessionalFeeSummaryController/grandTotalProfessionalFee */
  getGrandTotalProfessionalFee(): Observable<number> {
    return this.http.get<number>('/api/inwardProfessionalFeeSummaryController/grandTotalProfessionalFee');
  }

  /** POST /api/inwardProfessionalFeeSummaryController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/inwardProfessionalFeeSummaryController/makeNull', null);
  }

  /** GET /api/inwardProfessionalFeeSummaryController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardProfessionalFeeSummaryController/paymentMethod');
  }

  /** GET /api/inwardProfessionalFeeSummaryController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardProfessionalFeeSummaryController/toDate');
  }
}
