// Typed client of the REST endpoints that replace the JSF backing bean `vocabularyController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VocabularyControllerDownloadAsExcelRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class VocabularyControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/vocabularyController/downloadAsExcel */
  downloadAsExcel(body: VocabularyControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/vocabularyController/downloadAsExcel', body);
  }

  /** POST /api/vocabularyController/navigateToManageVocabularies */
  navigateToManageVocabularies(): Observable<void> {
    return this.http.post<void>('/api/vocabularyController/navigateToManageVocabularies', null);
  }
}
