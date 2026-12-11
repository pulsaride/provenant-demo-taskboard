// Typed client of the REST endpoints that replace the JSF backing bean `stockController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StockControllerSelectedItemExpiaringStocksView, StockControllerSelectedItemStocksView, StockControllerSelectedItemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StockControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/stockController/addItemNamesToAllStocks */
  addItemNamesToAllStocks(): Observable<void> {
    return this.http.post<void>('/api/stockController/addItemNamesToAllStocks', null);
  }

  /** GET /api/stockController/expiaringStockQty */
  getExpiaringStockQty(): Observable<number> {
    return this.http.get<number>('/api/stockController/expiaringStockQty');
  }

  /** GET /api/stockController/selectedItem */
  getSelectedItem(): Observable<StockControllerSelectedItemView> {
    return this.http.get<StockControllerSelectedItemView>('/api/stockController/selectedItem');
  }

  /** GET /api/stockController/selectedItemExpiaringStocks */
  getSelectedItemExpiaringStocks(): Observable<StockControllerSelectedItemExpiaringStocksView[]> {
    return this.http.get<StockControllerSelectedItemExpiaringStocksView[]>('/api/stockController/selectedItemExpiaringStocks');
  }

  /** GET /api/stockController/selectedItemStocks */
  getSelectedItemStocks(): Observable<StockControllerSelectedItemStocksView[]> {
    return this.http.get<StockControllerSelectedItemStocksView[]>('/api/stockController/selectedItemStocks');
  }

  /** GET /api/stockController/shortExpiaryDate */
  getShortExpiaryDate(): Observable<string> {
    return this.http.get<string>('/api/stockController/shortExpiaryDate');
  }

  /** GET /api/stockController/totalStockQty */
  getTotalStockQty(): Observable<number> {
    return this.http.get<number>('/api/stockController/totalStockQty');
  }
}
