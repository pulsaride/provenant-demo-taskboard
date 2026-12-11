// Typed client of the REST endpoints that replace the JSF backing bean `investigationMonthSummeryOwnController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InvestigationMonthSummeryOwnControllerExportInvestigationReportToExcelRequest, InvestigationMonthSummeryOwnControllerProcessInvestigationMonthEndDetailRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InvestigationMonthSummeryOwnControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/investigationMonthSummeryOwnController/countTotal2 */
  getCountTotal2(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnController/countTotal2');
  }

  /** POST /api/investigationMonthSummeryOwnController/exportInvestigationReportToExcel */
  exportInvestigationReportToExcel(body: InvestigationMonthSummeryOwnControllerExportInvestigationReportToExcelRequest): Observable<void> {
    return this.http.post<void>('/api/investigationMonthSummeryOwnController/exportInvestigationReportToExcel', body);
  }

  /** GET /api/investigationMonthSummeryOwnController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/investigationMonthSummeryOwnController/fromDate');
  }

  /** POST /api/investigationMonthSummeryOwnController/ixCountByInstitutionAndCollectingCentre */
  ixCountByInstitutionAndCollectingCentre(): Observable<void> {
    return this.http.post<void>('/api/investigationMonthSummeryOwnController/ixCountByInstitutionAndCollectingCentre', null);
  }

  /** POST /api/investigationMonthSummeryOwnController/processInvestigationMonthEndDetail */
  processInvestigationMonthEndDetail(body: InvestigationMonthSummeryOwnControllerProcessInvestigationMonthEndDetailRequest): Observable<void> {
    return this.http.post<void>('/api/investigationMonthSummeryOwnController/processInvestigationMonthEndDetail', body);
  }

  /** GET /api/investigationMonthSummeryOwnController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/investigationMonthSummeryOwnController/toDate');
  }

  /** GET /api/investigationMonthSummeryOwnController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnController/total');
  }

  /** GET /api/investigationMonthSummeryOwnController/totalCount */
  getTotalCount(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnController/totalCount');
  }

  /** GET /api/investigationMonthSummeryOwnController/totalInward */
  getTotalInward(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnController/totalInward');
  }

  /** GET /api/investigationMonthSummeryOwnController/totalInwardCount */
  getTotalInwardCount(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnController/totalInwardCount');
  }

  /** GET /api/investigationMonthSummeryOwnController/totalOpd */
  getTotalOpd(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnController/totalOpd');
  }

  /** GET /api/investigationMonthSummeryOwnController/totalOpdCount */
  getTotalOpdCount(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnController/totalOpdCount');
  }

  /** GET /api/investigationMonthSummeryOwnController/totalcc */
  getTotalcc(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnController/totalcc');
  }

  /** GET /api/investigationMonthSummeryOwnController/totalccCount */
  getTotalccCount(): Observable<number> {
    return this.http.get<number>('/api/investigationMonthSummeryOwnController/totalccCount');
  }
}
