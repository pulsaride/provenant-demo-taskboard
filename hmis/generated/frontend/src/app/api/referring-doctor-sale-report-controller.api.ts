// Typed client of the REST endpoints that replace the JSF backing bean `referringDoctorSaleReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentMethod, ReferringDoctorSaleReportControllerBillRowsView, ReferringDoctorSaleReportControllerItemRowsView, ReferringDoctorSaleReportControllerSummaryRowsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReferringDoctorSaleReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/referringDoctorSaleReportController/billRows */
  getBillRows(): Observable<ReferringDoctorSaleReportControllerBillRowsView[]> {
    return this.http.get<ReferringDoctorSaleReportControllerBillRowsView[]>('/api/referringDoctorSaleReportController/billRows');
  }

  /** GET /api/referringDoctorSaleReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/referringDoctorSaleReportController/fromDate');
  }

  /** GET /api/referringDoctorSaleReportController/itemRows */
  getItemRows(): Observable<ReferringDoctorSaleReportControllerItemRowsView[]> {
    return this.http.get<ReferringDoctorSaleReportControllerItemRowsView[]>('/api/referringDoctorSaleReportController/itemRows');
  }

  /** POST /api/referringDoctorSaleReportController/navigateToReferringDoctorSaleReport */
  navigateToReferringDoctorSaleReport(): Observable<void> {
    return this.http.post<void>('/api/referringDoctorSaleReportController/navigateToReferringDoctorSaleReport', null);
  }

  /** GET /api/referringDoctorSaleReportController/onlyWithoutDoctor */
  getOnlyWithoutDoctor(): Observable<boolean> {
    return this.http.get<boolean>('/api/referringDoctorSaleReportController/onlyWithoutDoctor');
  }

  /** GET /api/referringDoctorSaleReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/referringDoctorSaleReportController/paymentMethod');
  }

  /** GET /api/referringDoctorSaleReportController/summaryRows */
  getSummaryRows(): Observable<ReferringDoctorSaleReportControllerSummaryRowsView[]> {
    return this.http.get<ReferringDoctorSaleReportControllerSummaryRowsView[]>('/api/referringDoctorSaleReportController/summaryRows');
  }

  /** GET /api/referringDoctorSaleReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/referringDoctorSaleReportController/toDate');
  }
}
