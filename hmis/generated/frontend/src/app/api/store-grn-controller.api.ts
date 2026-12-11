// Typed client of the REST endpoints that replace the JSF backing bean `storeGrnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreGrnControllerBillExpensesView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreGrnControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeGrnController/billExpenses */
  getBillExpenses(): Observable<StoreGrnControllerBillExpensesView[]> {
    return this.http.get<StoreGrnControllerBillExpensesView[]>('/api/storeGrnController/billExpenses');
  }

  /** POST /api/storeGrnController/createSerialNumber */
  createSerialNumber(): Observable<void> {
    return this.http.post<void>('/api/storeGrnController/createSerialNumber', null);
  }

  /** POST /api/storeGrnController/navigateToRecieve */
  navigateToRecieve(): Observable<void> {
    return this.http.post<void>('/api/storeGrnController/navigateToRecieve', null);
  }
}
