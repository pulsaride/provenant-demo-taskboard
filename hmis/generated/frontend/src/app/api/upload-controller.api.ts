// Typed client of the REST endpoints that replace the JSF backing bean `uploadController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UploadControllerItemsView, UploadControllerSaveRequest, UploadControllerSelectedView, UploadControllerUploadRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class UploadControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/uploadController/items */
  getItems(): Observable<UploadControllerItemsView[]> {
    return this.http.get<UploadControllerItemsView[]>('/api/uploadController/items');
  }

  /** POST /api/uploadController/save */
  save(body: UploadControllerSaveRequest): Observable<void> {
    return this.http.post<void>('/api/uploadController/save', body);
  }

  /** GET /api/uploadController/selected */
  getSelected(): Observable<UploadControllerSelectedView> {
    return this.http.get<UploadControllerSelectedView>('/api/uploadController/selected');
  }

  /** POST /api/uploadController/toAddNewDiagnosisCardTemplateUpload */
  toAddNewDiagnosisCardTemplateUpload(): Observable<void> {
    return this.http.post<void>('/api/uploadController/toAddNewDiagnosisCardTemplateUpload', null);
  }

  /** POST /api/uploadController/toAddNewUpload */
  toAddNewUpload(): Observable<void> {
    return this.http.post<void>('/api/uploadController/toAddNewUpload', null);
  }

  /** POST /api/uploadController/toListDiagnosisCardUploads */
  toListDiagnosisCardUploads(): Observable<void> {
    return this.http.post<void>('/api/uploadController/toListDiagnosisCardUploads', null);
  }

  /** POST /api/uploadController/toListUploads */
  toListUploads(): Observable<void> {
    return this.http.post<void>('/api/uploadController/toListUploads', null);
  }

  /** POST /api/uploadController/toViewDiagnosisCardTemplateUpload */
  toViewDiagnosisCardTemplateUpload(): Observable<void> {
    return this.http.post<void>('/api/uploadController/toViewDiagnosisCardTemplateUpload', null);
  }

  /** POST /api/uploadController/upload */
  upload(body: UploadControllerUploadRequest): Observable<void> {
    return this.http.post<void>('/api/uploadController/upload', body);
  }
}
