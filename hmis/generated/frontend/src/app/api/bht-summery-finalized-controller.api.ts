// Typed client of the REST endpoints that replace the JSF backing bean `bhtSummeryFinalizedController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BhtSummeryFinalizedControllerBillView, BhtSummeryFinalizedControllerChargeTypeTotalsView, BhtSummeryFinalizedControllerCreditPaymentView, BhtSummeryFinalizedControllerPaidbyPatientBillListView, InwardChargeType, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BhtSummeryFinalizedControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bhtSummeryFinalizedController/bill */
  getBill(): Observable<BhtSummeryFinalizedControllerBillView> {
    return this.http.get<BhtSummeryFinalizedControllerBillView>('/api/bhtSummeryFinalizedController/bill');
  }

  /** GET /api/bhtSummeryFinalizedController/billFeeDiscount */
  getBillFeeDiscount(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billFeeDiscount');
  }

  /** GET /api/bhtSummeryFinalizedController/billFeeGross */
  getBillFeeGross(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billFeeGross');
  }

  /** GET /api/bhtSummeryFinalizedController/billFeeMargin */
  getBillFeeMargin(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billFeeMargin');
  }

  /** GET /api/bhtSummeryFinalizedController/billFeeNetValue */
  getBillFeeNetValue(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billFeeNetValue');
  }

  /** GET /api/bhtSummeryFinalizedController/billItemDiscount */
  getBillItemDiscount(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billItemDiscount');
  }

  /** GET /api/bhtSummeryFinalizedController/billItemDiscountPharmacy */
  getBillItemDiscountPharmacy(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billItemDiscountPharmacy');
  }

  /** GET /api/bhtSummeryFinalizedController/billItemGross */
  getBillItemGross(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billItemGross');
  }

  /** GET /api/bhtSummeryFinalizedController/billItemGrossPharmacy */
  getBillItemGrossPharmacy(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billItemGrossPharmacy');
  }

  /** GET /api/bhtSummeryFinalizedController/billItemMargin */
  getBillItemMargin(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billItemMargin');
  }

  /** GET /api/bhtSummeryFinalizedController/billItemMarginPharmacy */
  getBillItemMarginPharmacy(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billItemMarginPharmacy');
  }

  /** GET /api/bhtSummeryFinalizedController/billItemNetValue */
  getBillItemNetValue(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/billItemNetValue');
  }

  /** GET /api/bhtSummeryFinalizedController/ccPaidAmount */
  getCcPaidAmount(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/ccPaidAmount');
  }

  /** GET /api/bhtSummeryFinalizedController/chargeTypeTotals */
  getChargeTypeTotals(): Observable<BhtSummeryFinalizedControllerChargeTypeTotalsView[]> {
    return this.http.get<BhtSummeryFinalizedControllerChargeTypeTotalsView[]>('/api/bhtSummeryFinalizedController/chargeTypeTotals');
  }

  /** POST /api/bhtSummeryFinalizedController/createBhtBillFinalized */
  createBhtBillFinalized(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/createBhtBillFinalized', null);
  }

  /** POST /api/bhtSummeryFinalizedController/createTablesFinalized */
  createTablesFinalized(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/createTablesFinalized', null);
  }

  /** GET /api/bhtSummeryFinalizedController/creditCompanyCommittedPaidTotal */
  getCreditCompanyCommittedPaidTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/creditCompanyCommittedPaidTotal');
  }

  /** GET /api/bhtSummeryFinalizedController/creditCompanyCommittedTotal */
  getCreditCompanyCommittedTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/creditCompanyCommittedTotal');
  }

  /** GET /api/bhtSummeryFinalizedController/creditCompanyPaymentTotal */
  getCreditCompanyPaymentTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/creditCompanyPaymentTotal');
  }

  /** GET /api/bhtSummeryFinalizedController/creditPayment */
  getCreditPayment(): Observable<BhtSummeryFinalizedControllerCreditPaymentView[]> {
    return this.http.get<BhtSummeryFinalizedControllerCreditPaymentView[]>('/api/bhtSummeryFinalizedController/creditPayment');
  }

  /** GET /api/bhtSummeryFinalizedController/dateBasis */
  getDateBasis(): Observable<string> {
    return this.http.get<string>('/api/bhtSummeryFinalizedController/dateBasis');
  }

  /** POST /api/bhtSummeryFinalizedController/errorCheck */
  errorCheck(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/errorCheck', null);
  }

  /** POST /api/bhtSummeryFinalizedController/errorCheck2 */
  errorCheck2(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/errorCheck2', null);
  }

  /** POST /api/bhtSummeryFinalizedController/errorCorrecion */
  errorCorrecion(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/errorCorrecion', null);
  }

  /** POST /api/bhtSummeryFinalizedController/errorCorrection2 */
  errorCorrection2(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/errorCorrection2', null);
  }

  /** POST /api/bhtSummeryFinalizedController/errorCorrectionPharmacy */
  errorCorrectionPharmacy(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/errorCorrectionPharmacy', null);
  }

  /** POST /api/bhtSummeryFinalizedController/errorCorrectionService */
  errorCorrectionService(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/errorCorrectionService', null);
  }

  /** GET /api/bhtSummeryFinalizedController/finalBillDiscount */
  getFinalBillDiscount(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/finalBillDiscount');
  }

  /** GET /api/bhtSummeryFinalizedController/finalBillNetTotal */
  getFinalBillNetTotal(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/finalBillNetTotal');
  }

  /** GET /api/bhtSummeryFinalizedController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/bhtSummeryFinalizedController/fromDate');
  }

  /** GET /api/bhtSummeryFinalizedController/inwardChargeType */
  getInwardChargeType(): Observable<InwardChargeType> {
    return this.http.get<InwardChargeType>('/api/bhtSummeryFinalizedController/inwardChargeType');
  }

  /** POST /api/bhtSummeryFinalizedController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/makeNull', null);
  }

  /** GET /api/bhtSummeryFinalizedController/paidbyPatientBillList */
  getPaidbyPatientBillList(): Observable<BhtSummeryFinalizedControllerPaidbyPatientBillListView[]> {
    return this.http.get<BhtSummeryFinalizedControllerPaidbyPatientBillListView[]>('/api/bhtSummeryFinalizedController/paidbyPatientBillList');
  }

  /** GET /api/bhtSummeryFinalizedController/paidbyPatientTotalValue */
  getPaidbyPatientTotalValue(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/paidbyPatientTotalValue');
  }

  /** GET /api/bhtSummeryFinalizedController/patientPaidAmount */
  getPatientPaidAmount(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/patientPaidAmount');
  }

  /** GET /api/bhtSummeryFinalizedController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/bhtSummeryFinalizedController/paymentMethod');
  }

  /** POST /api/bhtSummeryFinalizedController/processBillItems */
  processBillItems(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/processBillItems', null);
  }

  /** POST /api/bhtSummeryFinalizedController/processBillItems2 */
  processBillItems2(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/processBillItems2', null);
  }

  /** POST /api/bhtSummeryFinalizedController/restFeeType */
  restFeeType(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/restFeeType', null);
  }

  /** POST /api/bhtSummeryFinalizedController/selectLitener */
  selectLitener(): Observable<void> {
    return this.http.post<void>('/api/bhtSummeryFinalizedController/selectLitener', null);
  }

  /** GET /api/bhtSummeryFinalizedController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/bhtSummeryFinalizedController/toDate');
  }

  /** GET /api/bhtSummeryFinalizedController/totalDiscount */
  getTotalDiscount(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/totalDiscount');
  }

  /** GET /api/bhtSummeryFinalizedController/totalDoc */
  getTotalDoc(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/totalDoc');
  }

  /** GET /api/bhtSummeryFinalizedController/totalHos */
  getTotalHos(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/totalHos');
  }

  /** GET /api/bhtSummeryFinalizedController/totalMed */
  getTotalMed(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/totalMed');
  }

  /** GET /api/bhtSummeryFinalizedController/totalNet */
  getTotalNet(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/totalNet');
  }

  /** GET /api/bhtSummeryFinalizedController/totalRoom */
  getTotalRoom(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/totalRoom');
  }

  /** GET /api/bhtSummeryFinalizedController/totalVat */
  getTotalVat(): Observable<number> {
    return this.http.get<number>('/api/bhtSummeryFinalizedController/totalVat');
  }
}
