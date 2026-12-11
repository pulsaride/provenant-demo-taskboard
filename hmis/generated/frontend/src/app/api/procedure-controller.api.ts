// Typed client of the REST endpoints that replace the JSF backing bean `procedureController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProcedureControllerDownloadAsExcelRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ProcedureControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/procedureController/downloadAsExcel */
  downloadAsExcel(body: ProcedureControllerDownloadAsExcelRequest): Observable<void> {
    return this.http.post<void>('/api/procedureController/downloadAsExcel', body);
  }

  /** POST /api/procedureController/navigateToManageProcedures */
  navigateToManageProcedures(): Observable<void> {
    return this.http.post<void>('/api/procedureController/navigateToManageProcedures', null);
  }
}
