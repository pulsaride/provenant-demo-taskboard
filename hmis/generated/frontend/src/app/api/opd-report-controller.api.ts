// Typed client of the REST endpoints that replace the JSF backing bean `opdReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OpdReportControllerBillItemReportBundleView, OpdReportControllerBundleReportView, OpdReportControllerHospitalDoctorFeeBundleView, OpdReportControllerLabDailySummaryDtosView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/opdReportController/billItemReportBundle */
  getBillItemReportBundle(): Observable<OpdReportControllerBillItemReportBundleView> {
    return this.http.get<OpdReportControllerBillItemReportBundleView>('/api/opdReportController/billItemReportBundle');
  }

  /** GET /api/opdReportController/bundleReport */
  getBundleReport(): Observable<OpdReportControllerBundleReportView> {
    return this.http.get<OpdReportControllerBundleReportView>('/api/opdReportController/bundleReport');
  }

  /** GET /api/opdReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/opdReportController/fromDate');
  }

  /** GET /api/opdReportController/hospitalDoctorFeeBundle */
  getHospitalDoctorFeeBundle(): Observable<OpdReportControllerHospitalDoctorFeeBundleView> {
    return this.http.get<OpdReportControllerHospitalDoctorFeeBundleView>('/api/opdReportController/hospitalDoctorFeeBundle');
  }

  /** GET /api/opdReportController/labDailySummaryDtos */
  getLabDailySummaryDtos(): Observable<OpdReportControllerLabDailySummaryDtosView[]> {
    return this.http.get<OpdReportControllerLabDailySummaryDtosView[]>('/api/opdReportController/labDailySummaryDtos');
  }

  /** POST /api/opdReportController/navigateToBillItemReport */
  navigateToBillItemReport(): Observable<void> {
    return this.http.post<void>('/api/opdReportController/navigateToBillItemReport', null);
  }

  /** POST /api/opdReportController/navigateToHospitalDoctorFeeReport */
  navigateToHospitalDoctorFeeReport(): Observable<void> {
    return this.http.post<void>('/api/opdReportController/navigateToHospitalDoctorFeeReport', null);
  }

  /** POST /api/opdReportController/navigateToOpdIncomeDailySummary */
  navigateToOpdIncomeDailySummary(): Observable<void> {
    return this.http.post<void>('/api/opdReportController/navigateToOpdIncomeDailySummary', null);
  }

  /** POST /api/opdReportController/navigateToOpdIncomeReportDto */
  navigateToOpdIncomeReportDto(): Observable<void> {
    return this.http.post<void>('/api/opdReportController/navigateToOpdIncomeReportDto', null);
  }

  /** POST /api/opdReportController/navigateToPatientIndicationsReport */
  navigateToPatientIndicationsReport(): Observable<void> {
    return this.http.post<void>('/api/opdReportController/navigateToPatientIndicationsReport', null);
  }

  /** GET /api/opdReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/opdReportController/paymentMethod');
  }

  /** GET /api/opdReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/opdReportController/toDate');
  }

  /** GET /api/opdReportController/totalAdditionCardValue */
  getTotalAdditionCardValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalAdditionCardValue');
  }

  /** GET /api/opdReportController/totalAdditionCashValue */
  getTotalAdditionCashValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalAdditionCashValue');
  }

  /** GET /api/opdReportController/totalAdditionCreditValue */
  getTotalAdditionCreditValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalAdditionCreditValue');
  }

  /** GET /api/opdReportController/totalAdditionDiscountValue */
  getTotalAdditionDiscountValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalAdditionDiscountValue');
  }

  /** GET /api/opdReportController/totalAdditionFundTransferValue */
  getTotalAdditionFundTransferValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalAdditionFundTransferValue');
  }

  /** GET /api/opdReportController/totalAdditionInwardCreditValue */
  getTotalAdditionInwardCreditValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalAdditionInwardCreditValue');
  }

  /** GET /api/opdReportController/totalAdditionOtherValue */
  getTotalAdditionOtherValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalAdditionOtherValue');
  }

  /** GET /api/opdReportController/totalAdditionServiceChargeValue */
  getTotalAdditionServiceChargeValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalAdditionServiceChargeValue');
  }

  /** GET /api/opdReportController/totalAdditionTotalValue */
  getTotalAdditionTotalValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalAdditionTotalValue');
  }

  /** GET /api/opdReportController/totalDeductionCardValue */
  getTotalDeductionCardValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalDeductionCardValue');
  }

  /** GET /api/opdReportController/totalDeductionCashValue */
  getTotalDeductionCashValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalDeductionCashValue');
  }

  /** GET /api/opdReportController/totalDeductionCreditValue */
  getTotalDeductionCreditValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalDeductionCreditValue');
  }

  /** GET /api/opdReportController/totalDeductionDiscountValue */
  getTotalDeductionDiscountValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalDeductionDiscountValue');
  }

  /** GET /api/opdReportController/totalDeductionFundTransferValue */
  getTotalDeductionFundTransferValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalDeductionFundTransferValue');
  }

  /** GET /api/opdReportController/totalDeductionInwardCreditValue */
  getTotalDeductionInwardCreditValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalDeductionInwardCreditValue');
  }

  /** GET /api/opdReportController/totalDeductionOtherValue */
  getTotalDeductionOtherValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalDeductionOtherValue');
  }

  /** GET /api/opdReportController/totalDeductionServiceChargeValue */
  getTotalDeductionServiceChargeValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalDeductionServiceChargeValue');
  }

  /** GET /api/opdReportController/totalDeductionTotalValue */
  getTotalDeductionTotalValue(): Observable<number> {
    return this.http.get<number>('/api/opdReportController/totalDeductionTotalValue');
  }
}
