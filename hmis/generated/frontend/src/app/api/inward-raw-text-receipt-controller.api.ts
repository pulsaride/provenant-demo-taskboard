// Typed client of the REST endpoints that replace the JSF backing bean `inwardRawTextReceiptController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardRawTextReceiptControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardRawTextReceiptController/lineWidth */
  getLineWidth(): Observable<number> {
    return this.http.get<number>('/api/inwardRawTextReceiptController/lineWidth');
  }

  /** POST /api/inwardRawTextReceiptController/saveSettings */
  saveSettings(): Observable<void> {
    return this.http.post<void>('/api/inwardRawTextReceiptController/saveSettings', null);
  }

  /** POST /api/inwardRawTextReceiptController/streamPrintAgentZip */
  streamPrintAgentZip(): Observable<void> {
    return this.http.post<void>('/api/inwardRawTextReceiptController/streamPrintAgentZip', null);
  }

  /** GET /api/inwardRawTextReceiptController/topMarginLines */
  getTopMarginLines(): Observable<number> {
    return this.http.get<number>('/api/inwardRawTextReceiptController/topMarginLines');
  }
}
