// Typed client of the REST endpoints that replace the JSF backing bean `inwardReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdmissionStatus, InwardReportControllerListBhtViceIncomeRequest, InwardReportControllerPaymentTypeAdmissionCountListView, InwardReportControllerSurgeryCountSurgeryWiseListView, InwardReportControllerTotalValuesSpcDocIncomeView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardReportController/addmitDetails */
  getAddmitDetails(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/addmitDetails');
  }

  /** GET /api/inwardReportController/admissionDischargeStatus */
  getAdmissionDischargeStatus(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/admissionDischargeStatus');
  }

  /** GET /api/inwardReportController/admissionReportProcessedAt */
  getAdmissionReportProcessedAt(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/admissionReportProcessedAt');
  }

  /** GET /api/inwardReportController/admissionReportProcessedBy */
  getAdmissionReportProcessedBy(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/admissionReportProcessedBy');
  }

  /** GET /api/inwardReportController/admissionStatus */
  getAdmissionStatus(): Observable<AdmissionStatus> {
    return this.http.get<AdmissionStatus>('/api/inwardReportController/admissionStatus');
  }

  /** GET /api/inwardReportController/barChartModel */
  getBarChartModel(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/barChartModel');
  }

  /** GET /api/inwardReportController/bhtNo */
  getBhtNo(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/bhtNo');
  }

  /** GET /api/inwardReportController/billedBy */
  getBilledBy(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/billedBy');
  }

  /** GET /api/inwardReportController/byDoctor */
  getByDoctor(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/byDoctor');
  }

  /** GET /api/inwardReportController/calTotal */
  getCalTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/calTotal');
  }

  /** GET /api/inwardReportController/calculatedAmount */
  getCalculatedAmount(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/calculatedAmount');
  }

  /** GET /api/inwardReportController/ccPaidTotal */
  getCcPaidTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/ccPaidTotal');
  }

  /** GET /api/inwardReportController/creditCompany */
  getCreditCompany(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/creditCompany');
  }

  /** GET /api/inwardReportController/creditPaid */
  getCreditPaid(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/creditPaid');
  }

  /** GET /api/inwardReportController/creditPaidAmount */
  getCreditPaidAmount(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/creditPaidAmount');
  }

  /** GET /api/inwardReportController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/dateBasis');
  }

  /** GET /api/inwardReportController/developers */
  getDevelopers(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/developers');
  }

  /** GET /api/inwardReportController/differentAmount */
  getDifferentAmount(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/differentAmount');
  }

  /** GET /api/inwardReportController/dischargeDate */
  getDischargeDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/dischargeDate');
  }

  /** GET /api/inwardReportController/dischargeFromDate */
  getDischargeFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/dischargeFromDate');
  }

  /** GET /api/inwardReportController/dischargeToDate */
  getDischargeToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/dischargeToDate');
  }

  /** GET /api/inwardReportController/dischargeType */
  getDischargeType(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/dischargeType');
  }

  /** GET /api/inwardReportController/discounts */
  getDiscounts(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/discounts');
  }

  /** GET /api/inwardReportController/doctorBarChartImage */
  getDoctorBarChartImage(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/doctorBarChartImage');
  }

  /** GET /api/inwardReportController/doctorLineChartImage */
  getDoctorLineChartImage(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/doctorLineChartImage');
  }

  /** GET /api/inwardReportController/dueAmount */
  getDueAmount(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/dueAmount');
  }

  /** GET /api/inwardReportController/dueTotal */
  getDueTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/dueTotal');
  }

  /** GET /api/inwardReportController/finalBillTotal */
  getFinalBillTotal(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/finalBillTotal');
  }

  /** GET /api/inwardReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/fromDate');
  }

  /** GET /api/inwardReportController/fromYearStartDate */
  getFromYearStartDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/fromYearStartDate');
  }

  /** GET /api/inwardReportController/grossTotals */
  getGrossTotals(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/grossTotals');
  }

  /** GET /api/inwardReportController/guardian */
  getGuardian(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/guardian');
  }

  /** GET /api/inwardReportController/invoceNo */
  getInvoceNo(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/invoceNo');
  }

  /** GET /api/inwardReportController/invoiceApprovedFromDate */
  getInvoiceApprovedFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/invoiceApprovedFromDate');
  }

  /** GET /api/inwardReportController/invoiceApprovedToDate */
  getInvoiceApprovedToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/invoiceApprovedToDate');
  }

  /** GET /api/inwardReportController/ipIncomeCashTotal */
  getIpIncomeCashTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/ipIncomeCashTotal');
  }

  /** GET /api/inwardReportController/ipIncomeCreditTotal */
  getIpIncomeCreditTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/ipIncomeCreditTotal');
  }

  /** GET /api/inwardReportController/ipIncomeNoPaymentMethodTotal */
  getIpIncomeNoPaymentMethodTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/ipIncomeNoPaymentMethodTotal');
  }

  /** GET /api/inwardReportController/ipIncomeTotalBillDiscount */
  getIpIncomeTotalBillDiscount(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/ipIncomeTotalBillDiscount');
  }

  /** GET /api/inwardReportController/ipIncomeTotalPatientPay */
  getIpIncomeTotalPatientPay(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/ipIncomeTotalPatientPay');
  }

  /** GET /api/inwardReportController/ipIncomeTotalSponsorPay */
  getIpIncomeTotalSponsorPay(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/ipIncomeTotalSponsorPay');
  }

  /** GET /api/inwardReportController/lineChartModel */
  getLineChartModel(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/lineChartModel');
  }

  /** POST /api/inwardReportController/listBhtViceIncome */
  listBhtViceIncome(body: InwardReportControllerListBhtViceIncomeRequest): Observable<void> {
    return this.http.post<void>('/api/inwardReportController/listBhtViceIncome', body);
  }

  /** GET /api/inwardReportController/netPaid */
  getNetPaid(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/netPaid');
  }

  /** GET /api/inwardReportController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/netTotal');
  }

  /** GET /api/inwardReportController/netTotals */
  getNetTotals(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/netTotals');
  }

  /** GET /api/inwardReportController/paid */
  getPaid(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/paid');
  }

  /** GET /api/inwardReportController/paidByPatient */
  getPaidByPatient(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/paidByPatient');
  }

  /** GET /api/inwardReportController/patientCategory */
  getPatientCategory(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/patientCategory');
  }

  /** GET /api/inwardReportController/patientCode */
  getPatientCode(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/patientCode');
  }

  /** GET /api/inwardReportController/patientPaidTotal */
  getPatientPaidTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/patientPaidTotal');
  }

  /** GET /api/inwardReportController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/inwardReportController/paymentMethod');
  }

  /** GET /api/inwardReportController/paymentMethord */
  getPaymentMethord(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/paymentMethord');
  }

  /** GET /api/inwardReportController/paymentType */
  getPaymentType(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/paymentType');
  }

  /** GET /api/inwardReportController/paymentTypeAdmissionCountList */
  getPaymentTypeAdmissionCountList(): Observable<InwardReportControllerPaymentTypeAdmissionCountListView[]> {
    return this.http.get<InwardReportControllerPaymentTypeAdmissionCountListView[]>('/api/inwardReportController/paymentTypeAdmissionCountList');
  }

  /** GET /api/inwardReportController/paymentTypeBarChartModel */
  getPaymentTypeBarChartModel(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/paymentTypeBarChartModel');
  }

  /** GET /api/inwardReportController/paymentTypeLineChartModel */
  getPaymentTypeLineChartModel(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/paymentTypeLineChartModel');
  }

  /** GET /api/inwardReportController/person */
  getPerson(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/person');
  }

  /** GET /api/inwardReportController/refDoctor */
  getRefDoctor(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/refDoctor');
  }

  /** GET /api/inwardReportController/reportType */
  getReportType(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/reportType');
  }

  /** GET /api/inwardReportController/room */
  getRoom(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/room');
  }

  /** GET /api/inwardReportController/specialtyBarChartImage */
  getSpecialtyBarChartImage(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/specialtyBarChartImage');
  }

  /** GET /api/inwardReportController/specialtyBarChartModel */
  getSpecialtyBarChartModel(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/specialtyBarChartModel');
  }

  /** GET /api/inwardReportController/specialtyLineChartImage */
  getSpecialtyLineChartImage(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/specialtyLineChartImage');
  }

  /** GET /api/inwardReportController/specialtyLineChartModel */
  getSpecialtyLineChartModel(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/specialtyLineChartModel');
  }

  /** GET /api/inwardReportController/surgeryCountSurgeryWiseList */
  getSurgeryCountSurgeryWiseList(): Observable<InwardReportControllerSurgeryCountSurgeryWiseListView[]> {
    return this.http.get<InwardReportControllerSurgeryCountSurgeryWiseListView[]>('/api/inwardReportController/surgeryCountSurgeryWiseList');
  }

  /** GET /api/inwardReportController/surgeryHeaders */
  getSurgeryHeaders(): Observable<string[]> {
    return this.http.get<string[]>('/api/inwardReportController/surgeryHeaders');
  }

  /** GET /api/inwardReportController/surgeryWiseBarChartModel */
  getSurgeryWiseBarChartModel(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/surgeryWiseBarChartModel');
  }

  /** GET /api/inwardReportController/surgeryWiseLineChartModel */
  getSurgeryWiseLineChartModel(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/surgeryWiseLineChartModel');
  }

  /** GET /api/inwardReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/toDate');
  }

  /** GET /api/inwardReportController/toYearEndDate */
  getToYearEndDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/toYearEndDate');
  }

  /** GET /api/inwardReportController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/total');
  }

  /** GET /api/inwardReportController/totalBilledBill */
  getTotalBilledBill(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/totalBilledBill');
  }

  /** GET /api/inwardReportController/totalCancelledBill */
  getTotalCancelledBill(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/totalCancelledBill');
  }

  /** GET /api/inwardReportController/totalRefundBill */
  getTotalRefundBill(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/totalRefundBill');
  }

  /** GET /api/inwardReportController/totalValuesSpcDocIncome */
  getTotalValuesSpcDocIncome(): Observable<InwardReportControllerTotalValuesSpcDocIncomeView> {
    return this.http.get<InwardReportControllerTotalValuesSpcDocIncomeView>('/api/inwardReportController/totalValuesSpcDocIncome');
  }

  /** GET /api/inwardReportController/totalVat */
  getTotalVat(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/totalVat');
  }

  /** GET /api/inwardReportController/totalVatCalculatedValue */
  getTotalVatCalculatedValue(): Observable<number> {
    return this.http.get<number>('/api/inwardReportController/totalVatCalculatedValue');
  }

  /** GET /api/inwardReportController/vatRegNo */
  getVatRegNo(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/vatRegNo');
  }

  /** GET /api/inwardReportController/visitType */
  getVisitType(): Observable<string> {
    return this.http.get<string>('/api/inwardReportController/visitType');
  }

  /** GET /api/inwardReportController/withFooter */
  getWithFooter(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/withFooter');
  }

  /** GET /api/inwardReportController/withProfessionalFee */
  getWithProfessionalFee(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/withProfessionalFee');
  }

  /** GET /api/inwardReportController/withoutCancelBHT */
  getWithoutCancelBHT(): Observable<boolean> {
    return this.http.get<boolean>('/api/inwardReportController/withoutCancelBHT');
  }
}
