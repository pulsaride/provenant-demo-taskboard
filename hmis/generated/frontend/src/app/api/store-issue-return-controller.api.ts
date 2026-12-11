// Typed client of the REST endpoints that replace the JSF backing bean `storeIssueReturnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreIssueReturnControllerReturnBillView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreIssueReturnControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeIssueReturnController/returnBill */
  getReturnBill(): Observable<StoreIssueReturnControllerReturnBillView> {
    return this.http.get<StoreIssueReturnControllerReturnBillView>('/api/storeIssueReturnController/returnBill');
  }
}
