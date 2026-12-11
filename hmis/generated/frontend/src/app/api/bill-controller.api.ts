// Typed client of the REST endpoints that replace the JSF backing bean `billController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillControllerClearPharmacyRequest, BillControllerSaveBillPharmacyCreditRequest, BillType, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BillControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/billController/addMissingBillTypeAtomics */
  addMissingBillTypeAtomics(): Observable<void> {
    return this.http.post<void>('/api/billController/addMissingBillTypeAtomics', null);
  }

  /** POST /api/billController/addMissingRefundStatusForCcRefunds */
  addMissingRefundStatusForCcRefunds(): Observable<void> {
    return this.http.post<void>('/api/billController/addMissingRefundStatusForCcRefunds', null);
  }

  /** POST /api/billController/addMissingValuesForCcCancellationBillItems */
  addMissingValuesForCcCancellationBillItems(): Observable<void> {
    return this.http.post<void>('/api/billController/addMissingValuesForCcCancellationBillItems', null);
  }

  /** GET /api/billController/billIdToAssignBillItems */
  getBillIdToAssignBillItems(): Observable<number> {
    return this.http.get<number>('/api/billController/billIdToAssignBillItems');
  }

  /** GET /api/billController/billType */
  getBillType(): Observable<BillType> {
    return this.http.get<BillType>('/api/billController/billType');
  }

  /** POST /api/billController/changeListener */
  changeListener(body: PaymentMethod): Observable<void> {
    return this.http.post<void>('/api/billController/changeListener', body);
  }

  /** POST /api/billController/clearPharmacy */
  clearPharmacy(body: BillControllerClearPharmacyRequest): Observable<void> {
    return this.http.post<void>('/api/billController/clearPharmacy', body);
  }

  /** GET /api/billController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/billController/comment');
  }

  /** POST /api/billController/convertPharmaceuticalBillItemReferanceFromErronouslyRecordedPharmacyRetailSaleCancellationPreBillToPharmacyRetailSalePreBillForAllBills */
  convertPharmaceuticalBillItemReferanceFromErronouslyRecordedPharmacyRetailSaleCancellationPreBillToPharmacyRetailSalePreBillForAllBills(): Observable<void> {
    return this.http.post<void>('/api/billController/convertPharmaceuticalBillItemReferanceFromErronouslyRecordedPharmacyRetailSaleCancellationPreBillToPharmacyRetailSalePreBillForAllBills', null);
  }

  /** POST /api/billController/correctBillItemRatesInDIRECT_ISSUE_INWARD_MEDICINE_RETURN */
  correctBillItemRatesInDIRECT_ISSUE_INWARD_MEDICINE_RETURN(): Observable<void> {
    return this.http.post<void>('/api/billController/correctBillItemRatesInDIRECT_ISSUE_INWARD_MEDICINE_RETURN', null);
  }

  /** POST /api/billController/correctBillItemRatesInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY */
  correctBillItemRatesInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY(): Observable<void> {
    return this.http.post<void>('/api/billController/correctBillItemRatesInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY', null);
  }

  /** GET /api/billController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/billController/discount');
  }

  /** POST /api/billController/fixReferancesInPharmacyGrnReturns */
  fixReferancesInPharmacyGrnReturns(): Observable<void> {
    return this.http.post<void>('/api/billController/fixReferancesInPharmacyGrnReturns', null);
  }

  /** POST /api/billController/fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS */
  fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS(): Observable<void> {
    return this.http.post<void>('/api/billController/fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS', null);
  }

  /** POST /api/billController/fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY */
  fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY(): Observable<void> {
    return this.http.post<void>('/api/billController/fixTotalInPHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY', null);
  }

  /** GET /api/billController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/billController/fromDate');
  }

  /** GET /api/billController/grosTotal */
  getGrosTotal(): Observable<number> {
    return this.http.get<number>('/api/billController/grosTotal');
  }

  /** POST /api/billController/navigateToBillById */
  navigateToBillById(params: { billId: number }): Observable<void> {
    return this.http.post<void>('/api/billController/navigateToBillById', null, { params: query(params) });
  }

  /** POST /api/billController/navigateToCancelOpdBatchBill */
  navigateToCancelOpdBatchBill(): Observable<void> {
    return this.http.post<void>('/api/billController/navigateToCancelOpdBatchBill', null);
  }

  /** GET /api/billController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/billController/netTotal');
  }

  /** GET /api/billController/opdPaymentCredit */
  getOpdPaymentCredit(): Observable<number> {
    return this.http.get<number>('/api/billController/opdPaymentCredit');
  }

  /** GET /api/billController/output */
  getOutput(): Observable<string> {
    return this.http.get<string>('/api/billController/output');
  }

  /** GET /api/billController/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/billController/paymentMethod');
  }

  /** POST /api/billController/prepareNewBill */
  prepareNewBill(): Observable<void> {
    return this.http.post<void>('/api/billController/prepareNewBill', null);
  }

  /** POST /api/billController/saveBillPharmacyCredit */
  saveBillPharmacyCredit(body: BillControllerSaveBillPharmacyCreditRequest): Observable<void> {
    return this.http.post<void>('/api/billController/saveBillPharmacyCredit', body);
  }

  /** GET /api/billController/sex */
  getSex(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/billController/sex');
  }

  /** GET /api/billController/title~1 */
  getTitle$1(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/billController/title~1');
  }

  /** GET /api/billController/title~2 */
  getTitle$2(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/billController/title~2');
  }

  /** GET /api/billController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/billController/toDate');
  }
}
