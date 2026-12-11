// Typed client of the REST endpoints that replace the JSF backing bean `cashSummeryControllerExcel1`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CashSummeryControllerExcel1BankingDataView, CashSummeryControllerExcel1Collections2HosView, CashSummeryControllerExcel1FinalSumeryView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CashSummeryControllerExcel1Api {
  private readonly http = inject(HttpClient);

  /** GET /api/cashSummeryControllerExcel1/agentCollectionTot */
  getAgentCollectionTot(): Observable<number> {
    return this.http.get<number>('/api/cashSummeryControllerExcel1/agentCollectionTot');
  }

  /** GET /api/cashSummeryControllerExcel1/bankingData */
  getBankingData(): Observable<CashSummeryControllerExcel1BankingDataView[]> {
    return this.http.get<CashSummeryControllerExcel1BankingDataView[]>('/api/cashSummeryControllerExcel1/bankingData');
  }

  /** GET /api/cashSummeryControllerExcel1/collections2Hos */
  getCollections2Hos(): Observable<CashSummeryControllerExcel1Collections2HosView[]> {
    return this.http.get<CashSummeryControllerExcel1Collections2HosView[]>('/api/cashSummeryControllerExcel1/collections2Hos');
  }

  /** GET /api/cashSummeryControllerExcel1/creditCompanyTotal */
  getCreditCompanyTotal(): Observable<number> {
    return this.http.get<number>('/api/cashSummeryControllerExcel1/creditCompanyTotal');
  }

  /** GET /api/cashSummeryControllerExcel1/finalSumery */
  getFinalSumery(): Observable<CashSummeryControllerExcel1FinalSumeryView[]> {
    return this.http.get<CashSummeryControllerExcel1FinalSumeryView[]>('/api/cashSummeryControllerExcel1/finalSumery');
  }

  /** GET /api/cashSummeryControllerExcel1/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/cashSummeryControllerExcel1/fromDate');
  }

  /** GET /api/cashSummeryControllerExcel1/opdHospitalTotal */
  getOpdHospitalTotal(): Observable<number> {
    return this.http.get<number>('/api/cashSummeryControllerExcel1/opdHospitalTotal');
  }

  /** GET /api/cashSummeryControllerExcel1/pharmacyTotal */
  getPharmacyTotal(): Observable<number> {
    return this.http.get<number>('/api/cashSummeryControllerExcel1/pharmacyTotal');
  }

  /** GET /api/cashSummeryControllerExcel1/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/cashSummeryControllerExcel1/toDate');
  }
}
