// Typed client of the REST endpoints that replace the JSF backing bean `pharmacySaleBhtController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmacySaleBhtControllerBhtIssueStockReportView, PharmacySaleBhtControllerDischargeConversionReportView, PharmacySaleBhtControllerSubstituteStocksView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacySaleBhtControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacySaleBhtController/bhtIssueStockReport */
  getBhtIssueStockReport(): Observable<PharmacySaleBhtControllerBhtIssueStockReportView[]> {
    return this.http.get<PharmacySaleBhtControllerBhtIssueStockReportView[]>('/api/pharmacySaleBhtController/bhtIssueStockReport');
  }

  /** GET /api/pharmacySaleBhtController/billItemDiscountTotal */
  getBillItemDiscountTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleBhtController/billItemDiscountTotal');
  }

  /** GET /api/pharmacySaleBhtController/billItemGrossTotal */
  getBillItemGrossTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleBhtController/billItemGrossTotal');
  }

  /** GET /api/pharmacySaleBhtController/billItemMarginTotal */
  getBillItemMarginTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleBhtController/billItemMarginTotal');
  }

  /** GET /api/pharmacySaleBhtController/billItemTotal */
  getBillItemTotal(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleBhtController/billItemTotal');
  }

  /** GET /api/pharmacySaleBhtController/dischargeConversionReport */
  getDischargeConversionReport(): Observable<PharmacySaleBhtControllerDischargeConversionReportView[]> {
    return this.http.get<PharmacySaleBhtControllerDischargeConversionReportView[]>('/api/pharmacySaleBhtController/dischargeConversionReport');
  }

  /** POST /api/pharmacySaleBhtController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleBhtController/makeNull', null);
  }

  /** POST /api/pharmacySaleBhtController/navigateToIssueMedicinesDirectlyForBhtRequest */
  navigateToIssueMedicinesDirectlyForBhtRequest(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleBhtController/navigateToIssueMedicinesDirectlyForBhtRequest', null);
  }

  /** GET /api/pharmacySaleBhtController/qty */
  getQty(): Observable<number> {
    return this.http.get<number>('/api/pharmacySaleBhtController/qty');
  }

  /** POST /api/pharmacySaleBhtController/resetAll */
  resetAll(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleBhtController/resetAll', null);
  }

  /** POST /api/pharmacySaleBhtController/resetAllForDischargeIssue */
  resetAllForDischargeIssue(): Observable<void> {
    return this.http.post<void>('/api/pharmacySaleBhtController/resetAllForDischargeIssue', null);
  }

  /** GET /api/pharmacySaleBhtController/substituteStocks */
  getSubstituteStocks(): Observable<PharmacySaleBhtControllerSubstituteStocksView[]> {
    return this.http.get<PharmacySaleBhtControllerSubstituteStocksView[]>('/api/pharmacySaleBhtController/substituteStocks');
  }
}
