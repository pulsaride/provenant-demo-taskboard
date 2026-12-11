// Typed client of the REST endpoints that replace the JSF backing bean `storeIssueController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreIssueControllerBillItemView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreIssueControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeIssueController/billItem */
  getBillItem(): Observable<StoreIssueControllerBillItemView> {
    return this.http.get<StoreIssueControllerBillItemView>('/api/storeIssueController/billItem');
  }

  /** GET /api/storeIssueController/errorMessage */
  getErrorMessage(): Observable<string> {
    return this.http.get<string>('/api/storeIssueController/errorMessage');
  }

  /** GET /api/storeIssueController/qty */
  getQty(): Observable<number> {
    return this.http.get<number>('/api/storeIssueController/qty');
  }
}
