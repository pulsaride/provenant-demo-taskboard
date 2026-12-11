// Typed client of the REST endpoints that replace the JSF backing bean `symptomController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SymptomControllerDeleteRequest, SymptomControllerDownloadAsExcelRequest, SymptomControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SymptomControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/symptomController/delete */
  delete(body: SymptomControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/symptomController/delete', body);
  }

  /** POST /api/symptomController/downloadAsExcel */
  downloadAsExcel(body: SymptomControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/symptomController/downloadAsExcel', body);
  }

  /** POST /api/symptomController/navigateToManageSymptoms */
  navigateToManageSymptoms(): Observable<void> {
    return this.http.post<void>('/api/symptomController/navigateToManageSymptoms', null);
  }

  /** POST /api/symptomController/saveSelected */
  saveSelected(body: SymptomControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/symptomController/saveSelected', body);
  }
}
