// Typed client of the REST endpoints that replace the JSF backing bean `investigationMonthSummeryOwnControllerSession`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillType, InvestigationMonthSummeryOwnControllerSessionBilllistTotalView, InvestigationMonthSummeryOwnControllerSessionCreateItemNewChangesSummeryRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InvestigationMonthSummeryOwnControllerSessionApi {
  private readonly http = inject(HttpClient);

  /** GET /api/investigationMonthSummeryOwnControllerSession/billType */
  getBillType(): Observable<BillType> {
    return this.http.get<BillType>('/api/investigationMonthSummeryOwnControllerSession/billType');
  }

  /** GET /api/investigationMonthSummeryOwnControllerSession/billTypeByInvestigation */
  getBillTypeByInvestigation(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/investigationMonthSummeryOwnControllerSession/billTypeByInvestigation');
  }

  /** GET /api/investigationMonthSummeryOwnControllerSession/billlistTotal */
  getBilllistTotal(): Observable<InvestigationMonthSummeryOwnControllerSessionBilllistTotalView> {
    return this.http.get<InvestigationMonthSummeryOwnControllerSessionBilllistTotalView>('/api/investigationMonthSummeryOwnControllerSession/billlistTotal');
  }

  /** POST /api/investigationMonthSummeryOwnControllerSession/clearList */
  clearList(): Observable<void> {
    return this.http.post<void>('/api/investigationMonthSummeryOwnControllerSession/clearList', null);
  }

  /** GET /api/investigationMonthSummeryOwnControllerSession/countTotal2 */
  getCountTotal2(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnControllerSession/countTotal2');
  }

  /** POST /api/investigationMonthSummeryOwnControllerSession/createInvestigationExistTable */
  createInvestigationExistTable(): Observable<void> {
    return this.http.post<void>('/api/investigationMonthSummeryOwnControllerSession/createInvestigationExistTable', null);
  }

  /** POST /api/investigationMonthSummeryOwnControllerSession/createInvestigationTable */
  createInvestigationTable(): Observable<void> {
    return this.http.post<void>('/api/investigationMonthSummeryOwnControllerSession/createInvestigationTable', null);
  }

  /** POST /api/investigationMonthSummeryOwnControllerSession/createItemNewChangesSummery */
  createItemNewChangesSummery(body: InvestigationMonthSummeryOwnControllerSessionCreateItemNewChangesSummeryRequest): Observable<void> {
    return this.http.post<void>('/api/investigationMonthSummeryOwnControllerSession/createItemNewChangesSummery', body);
  }

  /** GET /api/investigationMonthSummeryOwnControllerSession/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/investigationMonthSummeryOwnControllerSession/fromDate');
  }

  /** GET /api/investigationMonthSummeryOwnControllerSession/grantTotal */
  getGrantTotal(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnControllerSession/grantTotal');
  }

  /** GET /api/investigationMonthSummeryOwnControllerSession/itemValue */
  getItemValue(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnControllerSession/itemValue');
  }

  /** POST /api/investigationMonthSummeryOwnControllerSession/listnerSummeryTpe */
  listnerSummeryTpe(body: string): Observable<void> {
    return this.http.post<void>('/api/investigationMonthSummeryOwnControllerSession/listnerSummeryTpe', body);
  }

  /** GET /api/investigationMonthSummeryOwnControllerSession/summeryType */
  getSummeryType(): Observable<string> {
    return this.http.get<string>('/api/investigationMonthSummeryOwnControllerSession/summeryType');
  }

  /** GET /api/investigationMonthSummeryOwnControllerSession/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/investigationMonthSummeryOwnControllerSession/toDate');
  }

  /** GET /api/investigationMonthSummeryOwnControllerSession/totalCount */
  getTotalCount(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnControllerSession/totalCount');
  }

  /** GET /api/investigationMonthSummeryOwnControllerSession/totalType */
  getTotalType(): Observable<string> {
    return this.http.get<string>('/api/investigationMonthSummeryOwnControllerSession/totalType');
  }
}
