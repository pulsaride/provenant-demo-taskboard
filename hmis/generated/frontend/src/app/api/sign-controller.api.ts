// Typed client of the REST endpoints that replace the JSF backing bean `signController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SignControllerDeleteRequest, SignControllerDownloadAsExcelRequest, SignControllerPrepareAddRequest, SignControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SignControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/signController/delete */
  delete(body: SignControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/signController/delete', body);
  }

  /** POST /api/signController/downloadAsExcel */
  downloadAsExcel(body: SignControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/signController/downloadAsExcel', body);
  }

  /** POST /api/signController/navigateToManageSigns */
  navigateToManageSigns(): Observable<void> {
    return this.http.post<void>('/api/signController/navigateToManageSigns', null);
  }

  /** POST /api/signController/prepareAdd */
  prepareAdd(body: SignControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/signController/prepareAdd', body);
  }

  /** POST /api/signController/saveSelected */
  saveSelected(body: SignControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/signController/saveSelected', body);
  }
}
