// Typed client of the REST endpoints that replace the JSF backing bean `reportTemplateController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReportTemplateControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReportTemplateControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/reportTemplateController/date */
  getDate(): Observable<string> {
    return this.http.get<string>('/api/reportTemplateController/date');
  }

  /** GET /api/reportTemplateController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/reportTemplateController/fromDate');
  }

  /** GET /api/reportTemplateController/items */
  getItems(): Observable<ReportTemplateControllerItemsView[]> {
    return this.http.get<ReportTemplateControllerItemsView[]>('/api/reportTemplateController/items');
  }

  /** POST /api/reportTemplateController/navigateToAddNewReportTemplate */
  navigateToAddNewReportTemplate(): Observable<void> {
    return this.http.post<void>('/api/reportTemplateController/navigateToAddNewReportTemplate', null);
  }

  /** POST /api/reportTemplateController/navigateToEditReportTemplate */
  navigateToEditReportTemplate(): Observable<void> {
    return this.http.post<void>('/api/reportTemplateController/navigateToEditReportTemplate', null);
  }

  /** POST /api/reportTemplateController/navigateToGenerateReport */
  navigateToGenerateReport(): Observable<void> {
    return this.http.post<void>('/api/reportTemplateController/navigateToGenerateReport', null);
  }

  /** POST /api/reportTemplateController/navigateToReportTemplateList */
  navigateToReportTemplateList(): Observable<void> {
    return this.http.post<void>('/api/reportTemplateController/navigateToReportTemplateList', null);
  }

  /** GET /api/reportTemplateController/reportTemplateTypes */
  getReportTemplateTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/reportTemplateController/reportTemplateTypes');
  }

  /** GET /api/reportTemplateController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/reportTemplateController/toDate');
  }
}
