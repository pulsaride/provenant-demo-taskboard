// Typed client of the REST endpoints that replace the JSF backing bean `labReportExportImportController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LabReportExportImportControllerUploadedSuccessItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabReportExportImportControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/labReportExportImportController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/labReportExportImportController/makeNull', null);
  }

  /** GET /api/labReportExportImportController/uploadedSuccessItems */
  getUploadedSuccessItems(): Observable<LabReportExportImportControllerUploadedSuccessItemsView[]> {
    return this.http.get<LabReportExportImportControllerUploadedSuccessItemsView[]>('/api/labReportExportImportController/uploadedSuccessItems');
  }
}
