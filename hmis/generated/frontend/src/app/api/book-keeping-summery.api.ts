// Typed client of the REST endpoints that replace the JSF backing bean `bookKeepingSummery`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BookKeepingSummeryBksrView, BookKeepingSummeryBookKeepingSummeryRowsCreditView, BookKeepingSummeryBookKeepingSummeryRowsInwardView, BookKeepingSummeryBookKeepingSummeryRowsView, BookKeepingSummeryChannelBillsDtoListView, BookKeepingSummeryCollections2HosView, BookKeepingSummeryFinalValuesView, BookKeepingSummeryInwardCollectionsDtoListView, BookKeepingSummeryOpdCashDtoListView, BookKeepingSummeryOpdCreditDtoListView, BookKeepingSummeryPharmacySalesDtoListView, BookKeepingSummeryPharmacyWholeSalesDtoListView, BookKeepingSummeryVatTableOpdCashView, BookKeepingSummeryVatTableOpdCreditView, PaymentMethod } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BookKeepingSummeryApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bookKeepingSummery/agentPaymentTotal */
  getAgentPaymentTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/agentPaymentTotal');
  }

  /** GET /api/bookKeepingSummery/bksr */
  getBksr(): Observable<BookKeepingSummeryBksrView> {
    return this.http.get<BookKeepingSummeryBksrView>('/api/bookKeepingSummery/bksr');
  }

  /** GET /api/bookKeepingSummery/bookKeepingSummeryRows */
  getBookKeepingSummeryRows(): Observable<BookKeepingSummeryBookKeepingSummeryRowsView[]> {
    return this.http.get<BookKeepingSummeryBookKeepingSummeryRowsView[]>('/api/bookKeepingSummery/bookKeepingSummeryRows');
  }

  /** GET /api/bookKeepingSummery/bookKeepingSummeryRowsCredit */
  getBookKeepingSummeryRowsCredit(): Observable<BookKeepingSummeryBookKeepingSummeryRowsCreditView[]> {
    return this.http.get<BookKeepingSummeryBookKeepingSummeryRowsCreditView[]>('/api/bookKeepingSummery/bookKeepingSummeryRowsCredit');
  }

  /** GET /api/bookKeepingSummery/bookKeepingSummeryRowsInward */
  getBookKeepingSummeryRowsInward(): Observable<BookKeepingSummeryBookKeepingSummeryRowsInwardView[]> {
    return this.http.get<BookKeepingSummeryBookKeepingSummeryRowsInwardView[]>('/api/bookKeepingSummery/bookKeepingSummeryRowsInward');
  }

  /** GET /api/bookKeepingSummery/byDate */
  getByDate(): Observable<boolean> {
    return this.http.get<boolean>('/api/bookKeepingSummery/byDate');
  }

  /** GET /api/bookKeepingSummery/channelBillsDtoList */
  getChannelBillsDtoList(): Observable<BookKeepingSummeryChannelBillsDtoListView[]> {
    return this.http.get<BookKeepingSummeryChannelBillsDtoListView[]>('/api/bookKeepingSummery/channelBillsDtoList');
  }

  /** GET /api/bookKeepingSummery/channelTotal */
  getChannelTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/channelTotal');
  }

  /** GET /api/bookKeepingSummery/collectingCentrePaymentTotal */
  getCollectingCentrePaymentTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/collectingCentrePaymentTotal');
  }

  /** GET /api/bookKeepingSummery/collections2Hos */
  getCollections2Hos(): Observable<BookKeepingSummeryCollections2HosView[]> {
    return this.http.get<BookKeepingSummeryCollections2HosView[]>('/api/bookKeepingSummery/collections2Hos');
  }

  /** GET /api/bookKeepingSummery/countTotals */
  getCountTotals(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/countTotals');
  }

  /** GET /api/bookKeepingSummery/creditCompanyTotal */
  getCreditCompanyTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/creditCompanyTotal');
  }

  /** GET /api/bookKeepingSummery/creditCompanyTotalInward */
  getCreditCompanyTotalInward(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/creditCompanyTotalInward');
  }

  /** GET /api/bookKeepingSummery/creditCompanyTotalPharmacy */
  getCreditCompanyTotalPharmacy(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/creditCompanyTotalPharmacy');
  }

  /** GET /api/bookKeepingSummery/creditCompanyTotalPharmacyOld */
  getCreditCompanyTotalPharmacyOld(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/creditCompanyTotalPharmacyOld');
  }

  /** GET /api/bookKeepingSummery/finalValues */
  getFinalValues(): Observable<BookKeepingSummeryFinalValuesView[]> {
    return this.http.get<BookKeepingSummeryFinalValuesView[]>('/api/bookKeepingSummery/finalValues');
  }

  /** GET /api/bookKeepingSummery/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/bookKeepingSummery/fromDate');
  }

  /** GET /api/bookKeepingSummery/grandDtoTotal */
  getGrandDtoTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/grandDtoTotal');
  }

  /** GET /api/bookKeepingSummery/grantTotal */
  getGrantTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/grantTotal');
  }

  /** GET /api/bookKeepingSummery/inwardCollectionsDtoList */
  getInwardCollectionsDtoList(): Observable<BookKeepingSummeryInwardCollectionsDtoListView[]> {
    return this.http.get<BookKeepingSummeryInwardCollectionsDtoListView[]>('/api/bookKeepingSummery/inwardCollectionsDtoList');
  }

  /** GET /api/bookKeepingSummery/inwardPaymentTotal */
  getInwardPaymentTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/inwardPaymentTotal');
  }

  /** GET /api/bookKeepingSummery/opdCashDtoList */
  getOpdCashDtoList(): Observable<BookKeepingSummeryOpdCashDtoListView[]> {
    return this.http.get<BookKeepingSummeryOpdCashDtoListView[]>('/api/bookKeepingSummery/opdCashDtoList');
  }

  /** GET /api/bookKeepingSummery/opdCreditDtoList */
  getOpdCreditDtoList(): Observable<BookKeepingSummeryOpdCreditDtoListView[]> {
    return this.http.get<BookKeepingSummeryOpdCreditDtoListView[]>('/api/bookKeepingSummery/opdCreditDtoList');
  }

  /** GET /api/bookKeepingSummery/opdHospitalTotal */
  getOpdHospitalTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/opdHospitalTotal');
  }

  /** GET /api/bookKeepingSummery/opdHospitalTotalCredit */
  getOpdHospitalTotalCredit(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/opdHospitalTotalCredit');
  }

  /** GET /api/bookKeepingSummery/opdRegentTotal */
  getOpdRegentTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/opdRegentTotal');
  }

  /** GET /api/bookKeepingSummery/opdRegentTotalByPayMethod */
  getOpdRegentTotalByPayMethod(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/opdRegentTotalByPayMethod');
  }

  /** GET /api/bookKeepingSummery/opdRegentTotalWithCredit */
  getOpdRegentTotalWithCredit(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/opdRegentTotalWithCredit');
  }

  /** GET /api/bookKeepingSummery/opdStaffTotal */
  getOpdStaffTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/opdStaffTotal');
  }

  /** GET /api/bookKeepingSummery/opdStaffTotalCredit */
  getOpdStaffTotalCredit(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/opdStaffTotalCredit');
  }

  /** GET /api/bookKeepingSummery/outSideFeeTotal */
  getOutSideFeeTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/outSideFeeTotal');
  }

  /** GET /api/bookKeepingSummery/paymentMethod */
  getPaymentMethod(): Observable<PaymentMethod> {
    return this.http.get<PaymentMethod>('/api/bookKeepingSummery/paymentMethod');
  }

  /** GET /api/bookKeepingSummery/pharmacySalesDtoList */
  getPharmacySalesDtoList(): Observable<BookKeepingSummeryPharmacySalesDtoListView[]> {
    return this.http.get<BookKeepingSummeryPharmacySalesDtoListView[]>('/api/bookKeepingSummery/pharmacySalesDtoList');
  }

  /** GET /api/bookKeepingSummery/pharmacyTotal */
  getPharmacyTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/pharmacyTotal');
  }

  /** GET /api/bookKeepingSummery/pharmacyTotalCredit */
  getPharmacyTotalCredit(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/pharmacyTotalCredit');
  }

  /** GET /api/bookKeepingSummery/pharmacyWholeSaleTotal */
  getPharmacyWholeSaleTotal(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/pharmacyWholeSaleTotal');
  }

  /** GET /api/bookKeepingSummery/pharmacyWholeSaleTotalCredit */
  getPharmacyWholeSaleTotalCredit(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/pharmacyWholeSaleTotalCredit');
  }

  /** GET /api/bookKeepingSummery/pharmacyWholeSalesDtoList */
  getPharmacyWholeSalesDtoList(): Observable<BookKeepingSummeryPharmacyWholeSalesDtoListView[]> {
    return this.http.get<BookKeepingSummeryPharmacyWholeSalesDtoListView[]>('/api/bookKeepingSummery/pharmacyWholeSalesDtoList');
  }

  /** GET /api/bookKeepingSummery/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/bookKeepingSummery/toDate');
  }

  /** GET /api/bookKeepingSummery/totalRegentFee */
  getTotalRegentFee(): Observable<number> {
    return this.http.get<number>('/api/bookKeepingSummery/totalRegentFee');
  }

  /** GET /api/bookKeepingSummery/vatTableOpdCash */
  getVatTableOpdCash(): Observable<BookKeepingSummeryVatTableOpdCashView[]> {
    return this.http.get<BookKeepingSummeryVatTableOpdCashView[]>('/api/bookKeepingSummery/vatTableOpdCash');
  }

  /** GET /api/bookKeepingSummery/vatTableOpdCredit */
  getVatTableOpdCredit(): Observable<BookKeepingSummeryVatTableOpdCreditView[]> {
    return this.http.get<BookKeepingSummeryVatTableOpdCreditView[]>('/api/bookKeepingSummery/vatTableOpdCredit');
  }

  /** GET /api/bookKeepingSummery/withOutPro */
  getWithOutPro(): Observable<boolean> {
    return this.http.get<boolean>('/api/bookKeepingSummery/withOutPro');
  }
}
