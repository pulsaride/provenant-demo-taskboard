// Typed client of the REST endpoints that replace the JSF backing bean `inwardDocumentUploadController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InwardDocumentUploadControllerSelectedDocumentView, InwardDocumentUploadControllerUploadDocumentRequest, UploadType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardDocumentUploadControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardDocumentUploadController/comments */
  getComments(): Observable<string> {
    return this.http.get<string>('/api/inwardDocumentUploadController/comments');
  }

  /** GET /api/inwardDocumentUploadController/emailRecipient */
  getEmailRecipient(): Observable<string> {
    return this.http.get<string>('/api/inwardDocumentUploadController/emailRecipient');
  }

  /** GET /api/inwardDocumentUploadController/inwardUploadTypes */
  getInwardUploadTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/inwardDocumentUploadController/inwardUploadTypes');
  }

  /** GET /api/inwardDocumentUploadController/selectedDocument */
  getSelectedDocument(): Observable<InwardDocumentUploadControllerSelectedDocumentView> {
    return this.http.get<InwardDocumentUploadControllerSelectedDocumentView>('/api/inwardDocumentUploadController/selectedDocument');
  }

  /** GET /api/inwardDocumentUploadController/selectedUploadType */
  getSelectedUploadType(): Observable<UploadType> {
    return this.http.get<UploadType>('/api/inwardDocumentUploadController/selectedUploadType');
  }

  /** POST /api/inwardDocumentUploadController/sendDocumentEmail */
  sendDocumentEmail(body: string): Observable<void> {
    return this.http.post<void>('/api/inwardDocumentUploadController/sendDocumentEmail', body);
  }

  /** POST /api/inwardDocumentUploadController/uploadDocument */
  uploadDocument(body: InwardDocumentUploadControllerUploadDocumentRequest): Observable<void> {
    return this.http.post<void>('/api/inwardDocumentUploadController/uploadDocument', body);
  }
}
