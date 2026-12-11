// Typed client of the REST endpoints that replace the JSF backing bean `patientReportUploadController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PatientReportUploadControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/patientReportUploadController/removeUploadedFile */
  removeUploadedFile(): Observable<void> {
    return this.http.post<void>('/api/patientReportUploadController/removeUploadedFile', null);
  }

  /** POST /api/patientReportUploadController/reportApproval */
  reportApproval(): Observable<void> {
    return this.http.post<void>('/api/patientReportUploadController/reportApproval', null);
  }

  /** POST /api/patientReportUploadController/reportApprovalCancel */
  reportApprovalCancel(): Observable<void> {
    return this.http.post<void>('/api/patientReportUploadController/reportApprovalCancel', null);
  }

  /** POST /api/patientReportUploadController/uploadReport */
  uploadReport(): Observable<void> {
    return this.http.post<void>('/api/patientReportUploadController/uploadReport', null);
  }
}
