// Typed client of the REST endpoints that replace the JSF backing bean `reportFormatController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ReportFormatControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/reportFormatController/fileUrl */
  getFileUrl(): Observable<string> {
    return this.http.get<string>('/api/reportFormatController/fileUrl');
  }

  /** GET /api/reportFormatController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/reportFormatController/items');
  }

  /** POST /api/reportFormatController/navigateToReportTemplateImageUpload */
  navigateToReportTemplateImageUpload(): Observable<void> {
    return this.http.post<void>('/api/reportFormatController/navigateToReportTemplateImageUpload', null);
  }

  /** GET /api/reportFormatController/uploadPage */
  getUploadPage(): Observable<number> {
    return this.http.get<number>('/api/reportFormatController/uploadPage');
  }

  /** GET /api/reportFormatController/uploadPageChoices */
  getUploadPageChoices(): Observable<number[]> {
    return this.http.get<number[]>('/api/reportFormatController/uploadPageChoices');
  }

  /** GET /api/reportFormatController/viewImageType */
  getViewImageType(): Observable<string> {
    return this.http.get<string>('/api/reportFormatController/viewImageType');
  }
}
