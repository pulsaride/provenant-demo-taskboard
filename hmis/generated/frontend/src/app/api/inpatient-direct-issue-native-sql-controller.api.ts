// Typed client of the REST endpoints that replace the JSF backing bean `inpatientDirectIssueNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView, InpatientDirectIssueNativeSqlControllerPreBillView, InpatientDirectIssueNativeSqlControllerSubstituteStocksView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InpatientDirectIssueNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inpatientDirectIssueNativeSqlController/itemDataForSubstitution */
  getItemDataForSubstitution(): Observable<InpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView> {
    return this.http.get<InpatientDirectIssueNativeSqlControllerItemDataForSubstitutionView>('/api/inpatientDirectIssueNativeSqlController/itemDataForSubstitution');
  }

  /** GET /api/inpatientDirectIssueNativeSqlController/marginTotal */
  getMarginTotal(): Observable<number> {
    return this.http.get<number>('/api/inpatientDirectIssueNativeSqlController/marginTotal');
  }

  /** GET /api/inpatientDirectIssueNativeSqlController/preBill */
  getPreBill(): Observable<InpatientDirectIssueNativeSqlControllerPreBillView> {
    return this.http.get<InpatientDirectIssueNativeSqlControllerPreBillView>('/api/inpatientDirectIssueNativeSqlController/preBill');
  }

  /** GET /api/inpatientDirectIssueNativeSqlController/qty */
  getQty(): Observable<number> {
    return this.http.get<number>('/api/inpatientDirectIssueNativeSqlController/qty');
  }

  /** POST /api/inpatientDirectIssueNativeSqlController/replaceSelectedSubstitute */
  replaceSelectedSubstitute(): Observable<void> {
    return this.http.post<void>('/api/inpatientDirectIssueNativeSqlController/replaceSelectedSubstitute', null);
  }

  /** POST /api/inpatientDirectIssueNativeSqlController/resetAll */
  resetAll(): Observable<void> {
    return this.http.post<void>('/api/inpatientDirectIssueNativeSqlController/resetAll', null);
  }

  /** GET /api/inpatientDirectIssueNativeSqlController/substituteStocks */
  getSubstituteStocks(): Observable<InpatientDirectIssueNativeSqlControllerSubstituteStocksView[]> {
    return this.http.get<InpatientDirectIssueNativeSqlControllerSubstituteStocksView[]>('/api/inpatientDirectIssueNativeSqlController/substituteStocks');
  }
}
