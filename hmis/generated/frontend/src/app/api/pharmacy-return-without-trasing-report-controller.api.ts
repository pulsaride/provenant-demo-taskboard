// Typed client of the REST endpoints that replace the JSF backing bean `pharmacyReturnWithoutTrasingReportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReportViewType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmacyReturnWithoutTrasingReportControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/pharmacyReturnWithoutTrasingReportController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReturnWithoutTrasingReportController/fromDate');
  }

  /** GET /api/pharmacyReturnWithoutTrasingReportController/reportViewType */
  getReportViewType(): Observable<ReportViewType> {
    return this.http.get<ReportViewType>('/api/pharmacyReturnWithoutTrasingReportController/reportViewType');
  }

  /** GET /api/pharmacyReturnWithoutTrasingReportController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/pharmacyReturnWithoutTrasingReportController/toDate');
  }

  /** GET /api/pharmacyReturnWithoutTrasingReportController/totalRecordCount */
  getTotalRecordCount(): Observable<number> {
    return this.http.get<number>('/api/pharmacyReturnWithoutTrasingReportController/totalRecordCount');
  }
}
