// Typed client of the REST endpoints that replace the JSF backing bean `storeReportsStock`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreReportsStockFillAllDistributorStocksRequest, StoreReportsStockFillDepartmentExpiaryStocksRequest, StoreReportsStockFillDepartmentInventryStocksRequest, StoreReportsStockFillDepartmentNonEmptyItemStocksRequest, StoreReportsStockFillDepartmentNonmovingStocksRequest, StoreReportsStockFillDepartmentStocksMinusRequest, StoreReportsStockFillDepartmentStocksRequest, StoreReportsStockFillInventoryAssetsRequest, StoreReportsStockFillOneYearExpiaryRequest, StoreReportsStockFillOneYearNonmovingRequest, StoreReportsStockFillSixMonthsExpiaryRequest, StoreReportsStockFillSixMonthsNonmovingRequest, StoreReportsStockFillThreeMonthsExpiaryRequest, StoreReportsStockFillThreeMonthsNonmovingRequest, StoreReportsStockPrepareForPrintRequest, StoreReportsStockPrepareForViewRequest, StoreReportsStockReportKeyWordView, StoreReportsStockUpdateTagSerialNoRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreReportsStockApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeReportsStock/fillAllDistributorStocks */
  fillAllDistributorStocks(body: StoreReportsStockFillAllDistributorStocksRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillAllDistributorStocks', body);
  }

  /** POST /api/storeReportsStock/fillDepartmentExpiaryStocks */
  fillDepartmentExpiaryStocks(body: StoreReportsStockFillDepartmentExpiaryStocksRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillDepartmentExpiaryStocks', body);
  }

  /** POST /api/storeReportsStock/fillDepartmentInventryStocks */
  fillDepartmentInventryStocks(body: StoreReportsStockFillDepartmentInventryStocksRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillDepartmentInventryStocks', body);
  }

  /** POST /api/storeReportsStock/fillDepartmentNonEmptyItemStocks */
  fillDepartmentNonEmptyItemStocks(body: StoreReportsStockFillDepartmentNonEmptyItemStocksRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillDepartmentNonEmptyItemStocks', body);
  }

  /** POST /api/storeReportsStock/fillDepartmentNonmovingStocks */
  fillDepartmentNonmovingStocks(body: StoreReportsStockFillDepartmentNonmovingStocksRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillDepartmentNonmovingStocks', body);
  }

  /** POST /api/storeReportsStock/fillDepartmentStocks */
  fillDepartmentStocks(body: StoreReportsStockFillDepartmentStocksRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillDepartmentStocks', body);
  }

  /** POST /api/storeReportsStock/fillDepartmentStocksMinus */
  fillDepartmentStocksMinus(body: StoreReportsStockFillDepartmentStocksMinusRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillDepartmentStocksMinus', body);
  }

  /** POST /api/storeReportsStock/fillInventoryAssets */
  fillInventoryAssets(body: StoreReportsStockFillInventoryAssetsRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillInventoryAssets', body);
  }

  /** POST /api/storeReportsStock/fillOneYearExpiary */
  fillOneYearExpiary(body: StoreReportsStockFillOneYearExpiaryRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillOneYearExpiary', body);
  }

  /** POST /api/storeReportsStock/fillOneYearNonmoving */
  fillOneYearNonmoving(body: StoreReportsStockFillOneYearNonmovingRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillOneYearNonmoving', body);
  }

  /** POST /api/storeReportsStock/fillSixMonthsExpiary */
  fillSixMonthsExpiary(body: StoreReportsStockFillSixMonthsExpiaryRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillSixMonthsExpiary', body);
  }

  /** POST /api/storeReportsStock/fillSixMonthsNonmoving */
  fillSixMonthsNonmoving(body: StoreReportsStockFillSixMonthsNonmovingRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillSixMonthsNonmoving', body);
  }

  /** POST /api/storeReportsStock/fillThreeMonthsExpiary */
  fillThreeMonthsExpiary(body: StoreReportsStockFillThreeMonthsExpiaryRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillThreeMonthsExpiary', body);
  }

  /** POST /api/storeReportsStock/fillThreeMonthsNonmoving */
  fillThreeMonthsNonmoving(body: StoreReportsStockFillThreeMonthsNonmovingRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/fillThreeMonthsNonmoving', body);
  }

  /** GET /api/storeReportsStock/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/storeReportsStock/fromDate');
  }

  /** GET /api/storeReportsStock/fromDateE */
  getFromDateE(): Observable<string> {
    return this.http.get<string>('/api/storeReportsStock/fromDateE');
  }

  /** POST /api/storeReportsStock/prepareForPrint */
  prepareForPrint(body: StoreReportsStockPrepareForPrintRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/prepareForPrint', body);
  }

  /** POST /api/storeReportsStock/prepareForView */
  prepareForView(body: StoreReportsStockPrepareForViewRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/prepareForView', body);
  }

  /** GET /api/storeReportsStock/reportKeyWord */
  getReportKeyWord(): Observable<StoreReportsStockReportKeyWordView> {
    return this.http.get<StoreReportsStockReportKeyWordView>('/api/storeReportsStock/reportKeyWord');
  }

  /** GET /api/storeReportsStock/stockPurchaseValue */
  getStockPurchaseValue(): Observable<number> {
    return this.http.get<number>('/api/storeReportsStock/stockPurchaseValue');
  }

  /** GET /api/storeReportsStock/stockSaleValue */
  getStockSaleValue(): Observable<number> {
    return this.http.get<number>('/api/storeReportsStock/stockSaleValue');
  }

  /** GET /api/storeReportsStock/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/storeReportsStock/toDate');
  }

  /** GET /api/storeReportsStock/toDateE */
  getToDateE(): Observable<string> {
    return this.http.get<string>('/api/storeReportsStock/toDateE');
  }

  /** POST /api/storeReportsStock/updateTagSerialNo */
  updateTagSerialNo(body: StoreReportsStockUpdateTagSerialNoRequest): Observable<void> {
    return this.http.post<void>('/api/storeReportsStock/updateTagSerialNo', body);
  }
}
