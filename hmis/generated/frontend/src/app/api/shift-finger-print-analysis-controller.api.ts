// Typed client of the REST endpoints that replace the JSF backing bean `shiftFingerPrintAnalysisController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ShiftFingerPrintAnalysisControllerMakeTableNullRequest, ShiftFingerPrintAnalysisControllerSelectRosterLstenerRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ShiftFingerPrintAnalysisControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/shiftFingerPrintAnalysisController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/shiftFingerPrintAnalysisController/fromDate');
  }

  /** POST /api/shiftFingerPrintAnalysisController/makeTableNull */
  makeTableNull(body: ShiftFingerPrintAnalysisControllerMakeTableNullRequest): Observable<void> {
    return this.http.post<void>('/api/shiftFingerPrintAnalysisController/makeTableNull', body);
  }

  /** POST /api/shiftFingerPrintAnalysisController/selectRosterLstener */
  selectRosterLstener(body: ShiftFingerPrintAnalysisControllerSelectRosterLstenerRequest): Observable<void> {
    return this.http.post<void>('/api/shiftFingerPrintAnalysisController/selectRosterLstener', body);
  }

  /** GET /api/shiftFingerPrintAnalysisController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/shiftFingerPrintAnalysisController/toDate');
  }
}
