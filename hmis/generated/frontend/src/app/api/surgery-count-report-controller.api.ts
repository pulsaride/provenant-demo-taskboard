// Typed client of the REST endpoints that replace the JSF backing bean `surgeryCountReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SurgeryCountReportControllerDownloadExcelWithChartRequest, SurgeryCountReportControllerDownloadPdfWithChartRequest, SurgeryCountReportControllerProcessSurgeryCountTypeReportRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SurgeryCountReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/surgeryCountReportController/barChartImageBase64 */
  getBarChartImageBase64(): Observable<string> {
    return this.http.get<string>('/api/surgeryCountReportController/barChartImageBase64');
  }

  /** POST /api/surgeryCountReportController/downloadExcelWithChart */
  downloadExcelWithChart(body: SurgeryCountReportControllerDownloadExcelWithChartRequest): Observable<void> {
    return this.http.post<void>('/api/surgeryCountReportController/downloadExcelWithChart', body);
  }

  /** POST /api/surgeryCountReportController/downloadPdfWithChart */
  downloadPdfWithChart(body: SurgeryCountReportControllerDownloadPdfWithChartRequest): Observable<void> {
    return this.http.post<void>('/api/surgeryCountReportController/downloadPdfWithChart', body);
  }

  /** GET /api/surgeryCountReportController/fromYearStartDate */
  getFromYearStartDate(): Observable<string> {
    return this.http.get<string>('/api/surgeryCountReportController/fromYearStartDate');
  }

  /** GET /api/surgeryCountReportController/lineChartImageBase64 */
  getLineChartImageBase64(): Observable<string> {
    return this.http.get<string>('/api/surgeryCountReportController/lineChartImageBase64');
  }

  /** POST /api/surgeryCountReportController/processSurgeryCountTypeReport */
  processSurgeryCountTypeReport(body: SurgeryCountReportControllerProcessSurgeryCountTypeReportRequest): Observable<void> {
    return this.http.post<void>('/api/surgeryCountReportController/processSurgeryCountTypeReport', body);
  }

  /** GET /api/surgeryCountReportController/surgeryCategoryNames */
  getSurgeryCategoryNames(): Observable<string[]> {
    return this.http.get<string[]>('/api/surgeryCountReportController/surgeryCategoryNames');
  }

  /** GET /api/surgeryCountReportController/surgeryCountBarChartModel */
  getSurgeryCountBarChartModel(): Observable<string> {
    return this.http.get<string>('/api/surgeryCountReportController/surgeryCountBarChartModel');
  }

  /** GET /api/surgeryCountReportController/surgeryCountChartType */
  getSurgeryCountChartType(): Observable<string> {
    return this.http.get<string>('/api/surgeryCountReportController/surgeryCountChartType');
  }

  /** GET /api/surgeryCountReportController/surgeryCountLineChartModel */
  getSurgeryCountLineChartModel(): Observable<string> {
    return this.http.get<string>('/api/surgeryCountReportController/surgeryCountLineChartModel');
  }

  /** GET /api/surgeryCountReportController/toYearEndDate */
  getToYearEndDate(): Observable<string> {
    return this.http.get<string>('/api/surgeryCountReportController/toYearEndDate');
  }

  /** GET /api/surgeryCountReportController/totalAllSurgeryCount */
  getTotalAllSurgeryCount(): Observable<number> {
    return this.http.get<number>('/api/surgeryCountReportController/totalAllSurgeryCount');
  }
}
