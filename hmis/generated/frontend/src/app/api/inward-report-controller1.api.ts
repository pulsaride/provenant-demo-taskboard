// Typed client of the REST endpoints that replace the JSF backing bean `inwardReportController1`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, InwardReportController1FinalValuesView, InwardReportController1InwardChargesView, InwardReportController1PaidbyPatientView, InwardReportController1PatientRoomsView, InwardReportController1ProcessForItemsWithInwardMatrixRequest, InwardReportController1TimedServicesView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardReportController1Api {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardReportController1/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/inwardReportController1/admissionStatus');
  }

  /** GET /api/inwardReportController1/billFeeDiscount */
  getBillFeeDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/billFeeDiscount');
  }

  /** GET /api/inwardReportController1/billFeeMargin */
  getBillFeeMargin(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/billFeeMargin');
  }

  /** GET /api/inwardReportController1/billFeeNet */
  getBillFeeNet(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/billFeeNet');
  }

  /** GET /api/inwardReportController1/billFreeGross */
  getBillFreeGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/billFreeGross');
  }

  /** GET /api/inwardReportController1/billItemNetValue */
  getBillItemNetValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/billItemNetValue');
  }

  /** GET /api/inwardReportController1/billfeePaidValue */
  getBillfeePaidValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/billfeePaidValue');
  }

  /** GET /api/inwardReportController1/commitmentBalanceTotal */
  getCommitmentBalanceTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/commitmentBalanceTotal');
  }

  /** GET /api/inwardReportController1/commitmentPaidTotal */
  getCommitmentPaidTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/commitmentPaidTotal');
  }

  /** GET /api/inwardReportController1/commitmentProcessedAt */
  getCommitmentProcessedAt(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController1/commitmentProcessedAt');
  }

  /** GET /api/inwardReportController1/commitmentTotal */
  getCommitmentTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/commitmentTotal');
  }

  /** GET /api/inwardReportController1/creditPaymentTotalValue */
  getCreditPaymentTotalValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/creditPaymentTotalValue');
  }

  /** GET /api/inwardReportController1/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController1/dateBasis');
  }

  /** GET /api/inwardReportController1/debtorBillTotal */
  getDebtorBillTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/debtorBillTotal');
  }

  /** GET /api/inwardReportController1/debtorOutstandingTotal */
  getDebtorOutstandingTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/debtorOutstandingTotal');
  }

  /** GET /api/inwardReportController1/debtorPaidTotal */
  getDebtorPaidTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/debtorPaidTotal');
  }

  /** GET /api/inwardReportController1/finalValues */
  getFinalValues(): Observable<InwardReportController1FinalValuesView[]> {
    return this.http.get<InwardReportController1FinalValuesView[]>('/api/inwardReportController1/finalValues');
  }

  /** GET /api/inwardReportController1/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController1/fromDate');
  }

  /** GET /api/inwardReportController1/fromDatePaid */
  getFromDatePaid(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController1/fromDatePaid');
  }

  /** GET /api/inwardReportController1/inwardAdmissionFeeNetValue */
  getInwardAdmissionFeeNetValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/inwardAdmissionFeeNetValue');
  }

  /** GET /api/inwardReportController1/inwardCharges */
  getInwardCharges(): Observable<InwardReportController1InwardChargesView[]> {
    return this.http.get<InwardReportController1InwardChargesView[]>('/api/inwardReportController1/inwardCharges');
  }

  /** GET /api/inwardReportController1/inwardDiscount */
  getInwardDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/inwardDiscount');
  }

  /** GET /api/inwardReportController1/inwardGeneralIssuingNetValue */
  getInwardGeneralIssuingNetValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/inwardGeneralIssuingNetValue');
  }

  /** GET /api/inwardReportController1/inwardGross */
  getInwardGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/inwardGross');
  }

  /** GET /api/inwardReportController1/inwardMargin */
  getInwardMargin(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/inwardMargin');
  }

  /** GET /api/inwardReportController1/inwardMedicieneNetValue */
  getInwardMedicieneNetValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/inwardMedicieneNetValue');
  }

  /** GET /api/inwardReportController1/inwardNetValue */
  getInwardNetValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/inwardNetValue');
  }

  /** GET /api/inwardReportController1/inwardOutSideNetValue */
  getInwardOutSideNetValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/inwardOutSideNetValue');
  }

  /** GET /api/inwardReportController1/opdServiceDiscount */
  getOpdServiceDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/opdServiceDiscount');
  }

  /** GET /api/inwardReportController1/opdServiceMargin */
  getOpdServiceMargin(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/opdServiceMargin');
  }

  /** GET /api/inwardReportController1/opdServiceNetValue */
  getOpdServiceNetValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/opdServiceNetValue');
  }

  /** GET /api/inwardReportController1/opdSrviceGross */
  getOpdSrviceGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/opdSrviceGross');
  }

  /** GET /api/inwardReportController1/outstandingOnly */
  getOutstandingOnly(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController1/outstandingOnly');
  }

  /** GET /api/inwardReportController1/paidbyPatient */
  getPaidbyPatient(): Observable<InwardReportController1PaidbyPatientView[]> {
    return this.http.get<InwardReportController1PaidbyPatientView[]>('/api/inwardReportController1/paidbyPatient');
  }

  /** GET /api/inwardReportController1/paidbyPatientTotalValue */
  getPaidbyPatientTotalValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/paidbyPatientTotalValue');
  }

  /** GET /api/inwardReportController1/patientRooms */
  getPatientRooms(): Observable<InwardReportController1PatientRoomsView[]> {
    return this.http.get<InwardReportController1PatientRoomsView[]>('/api/inwardReportController1/patientRooms');
  }

  /** GET /api/inwardReportController1/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardReportController1/paymentMethod');
  }

  /** POST /api/inwardReportController1/processForItemsWithInwardMatrix */
  processForItemsWithInwardMatrix(body: InwardReportController1ProcessForItemsWithInwardMatrixRequest): Observable<void> {
    return this.http.post<void>('/api/inwardReportController1/processForItemsWithInwardMatrix', body);
  }

  /** GET /api/inwardReportController1/professionalGross */
  getProfessionalGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/professionalGross');
  }

  /** GET /api/inwardReportController1/professionalGrossPaid */
  getProfessionalGrossPaid(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/professionalGrossPaid');
  }

  /** GET /api/inwardReportController1/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController1/reportType');
  }

  /** POST /api/inwardReportController1/resetCreditCompanyReports */
  resetCreditCompanyReports(): Observable<void> {
    return this.http.post<void>('/api/inwardReportController1/resetCreditCompanyReports', null);
  }

  /** GET /api/inwardReportController1/roomDiscount */
  getRoomDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/roomDiscount');
  }

  /** GET /api/inwardReportController1/roomGross */
  getRoomGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/roomGross');
  }

  /** GET /api/inwardReportController1/timedDiscount */
  getTimedDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/timedDiscount');
  }

  /** GET /api/inwardReportController1/timedGross */
  getTimedGross(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController1/timedGross');
  }

  /** GET /api/inwardReportController1/timedServices */
  getTimedServices(): Observable<InwardReportController1TimedServicesView[]> {
    return this.http.get<InwardReportController1TimedServicesView[]>('/api/inwardReportController1/timedServices');
  }

  /** GET /api/inwardReportController1/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController1/toDate');
  }

  /** GET /api/inwardReportController1/toDatePaid */
  getToDatePaid(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController1/toDatePaid');
  }
}
