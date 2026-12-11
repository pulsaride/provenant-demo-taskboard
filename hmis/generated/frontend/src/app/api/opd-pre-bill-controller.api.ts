// Typed client of the REST endpoints that replace the JSF backing bean `opdPreBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OpdPreBillControllerSearchKeywordView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdPreBillControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/opdPreBillController/cancellAll */
  cancellAll(): Observable<void> {
    return this.http.post<void>('/api/opdPreBillController/cancellAll', null);
  }

  /** GET /api/opdPreBillController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/opdPreBillController/comment');
  }

  /** GET /api/opdPreBillController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/opdPreBillController/discount');
  }

  /** GET /api/opdPreBillController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/opdPreBillController/fromDate');
  }

  /** POST /api/opdPreBillController/navigateToBillingForCashierFromMenu */
  navigateToBillingForCashierFromMenu(): Observable<void> {
    return this.http.post<void>('/api/opdPreBillController/navigateToBillingForCashierFromMenu', null);
  }

  /** GET /api/opdPreBillController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/opdPreBillController/netTotal');
  }

  /** POST /api/opdPreBillController/prepareNewBill */
  prepareNewBill(): Observable<void> {
    return this.http.post<void>('/api/opdPreBillController/prepareNewBill', null);
  }

  /** GET /api/opdPreBillController/searchKeyword */
  getSearchKeyword(): Observable<OpdPreBillControllerSearchKeywordView> {
    return this.http.get<OpdPreBillControllerSearchKeywordView>('/api/opdPreBillController/searchKeyword');
  }

  /** GET /api/opdPreBillController/sessionDate */
  getSessionDate(): Observable<string> {
    return this.http.get<string>('/api/opdPreBillController/sessionDate');
  }

  /** GET /api/opdPreBillController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/opdPreBillController/toDate');
  }

  /** GET /api/opdPreBillController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/opdPreBillController/total');
  }
}
