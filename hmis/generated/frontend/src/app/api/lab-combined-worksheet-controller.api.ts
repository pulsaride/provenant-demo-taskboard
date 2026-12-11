// Typed client of the REST endpoints that replace the JSF backing bean `labCombinedWorksheetController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LabCombinedWorksheetControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/labCombinedWorksheetController/clear */
  clear(): Observable<void> {
    return this.http.post<void>('/api/labCombinedWorksheetController/clear', null);
  }

  /** POST /api/labCombinedWorksheetController/processCombinedWorksheet */
  processCombinedWorksheet(): Observable<void> {
    return this.http.post<void>('/api/labCombinedWorksheetController/processCombinedWorksheet', null);
  }
}
