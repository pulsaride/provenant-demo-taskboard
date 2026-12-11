// Typed client of the REST endpoints that replace the JSF backing bean `diagnosisController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DiagnosisControllerDownloadAsExcelRequest, DiagnosisControllerPrepareAddRequest, DiagnosisControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DiagnosisControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/diagnosisController/downloadAsExcel */
  downloadAsExcel(body: DiagnosisControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/diagnosisController/downloadAsExcel', body);
  }

  /** POST /api/diagnosisController/navigateToListDiagnoses */
  navigateToListDiagnoses(): Observable<void> {
    return this.http.post<void>('/api/diagnosisController/navigateToListDiagnoses', null);
  }

  /** POST /api/diagnosisController/navigateToManageDiagnoses */
  navigateToManageDiagnoses(): Observable<void> {
    return this.http.post<void>('/api/diagnosisController/navigateToManageDiagnoses', null);
  }

  /** POST /api/diagnosisController/prepareAdd */
  prepareAdd(body: DiagnosisControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/diagnosisController/prepareAdd', body);
  }

  /** POST /api/diagnosisController/saveSelected */
  saveSelected(body: DiagnosisControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/diagnosisController/saveSelected', body);
  }
}
