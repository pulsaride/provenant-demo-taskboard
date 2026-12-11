// Typed client of the REST endpoints that replace the JSF backing bean `coveringLetterController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CoveringLetterControllerCurrentView, CoveringLetterControllerRowsView, CoveringLetterControllerSelectedLetterView, CoveringLetterRecordType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CoveringLetterControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/coveringLetterController/cancelComment */
  getCancelComment(): Observable<string> {
    return this.http.get<string>('/api/coveringLetterController/cancelComment');
  }

  /** POST /api/coveringLetterController/cancelSelectedLetter */
  cancelSelectedLetter(body: string): Observable<void> {
    return this.http.post<void>('/api/coveringLetterController/cancelSelectedLetter', body);
  }

  /** GET /api/coveringLetterController/current */
  getCurrent(): Observable<CoveringLetterControllerCurrentView> {
    return this.http.get<CoveringLetterControllerCurrentView>('/api/coveringLetterController/current');
  }

  /** GET /api/coveringLetterController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/coveringLetterController/fromDate');
  }

  /** POST /api/coveringLetterController/navigateBackFromPrint */
  navigateBackFromPrint(): Observable<void> {
    return this.http.post<void>('/api/coveringLetterController/navigateBackFromPrint', null);
  }

  /** GET /api/coveringLetterController/onlyUnsettled */
  getOnlyUnsettled(): Observable<boolean> {
    return this.http.get<boolean>('/api/coveringLetterController/onlyUnsettled');
  }

  /** GET /api/coveringLetterController/recordType */
  getRecordType(): Observable<CoveringLetterRecordType> {
    return this.http.get<CoveringLetterRecordType>('/api/coveringLetterController/recordType');
  }

  /** POST /api/coveringLetterController/recordTypeChanged */
  recordTypeChanged(body: CoveringLetterRecordType): Observable<void> {
    return this.http.post<void>('/api/coveringLetterController/recordTypeChanged', body);
  }

  /** GET /api/coveringLetterController/recordTypes */
  getRecordTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/coveringLetterController/recordTypes');
  }

  /** GET /api/coveringLetterController/rows */
  getRows(): Observable<CoveringLetterControllerRowsView[]> {
    return this.http.get<CoveringLetterControllerRowsView[]>('/api/coveringLetterController/rows');
  }

  /** GET /api/coveringLetterController/searchFromDate */
  getSearchFromDate(): Observable<string> {
    return this.http.get<string>('/api/coveringLetterController/searchFromDate');
  }

  /** GET /api/coveringLetterController/searchReferenceNo */
  getSearchReferenceNo(): Observable<string> {
    return this.http.get<string>('/api/coveringLetterController/searchReferenceNo');
  }

  /** GET /api/coveringLetterController/searchToDate */
  getSearchToDate(): Observable<string> {
    return this.http.get<string>('/api/coveringLetterController/searchToDate');
  }

  /** GET /api/coveringLetterController/selectedLetter */
  getSelectedLetter(): Observable<CoveringLetterControllerSelectedLetterView> {
    return this.http.get<CoveringLetterControllerSelectedLetterView>('/api/coveringLetterController/selectedLetter');
  }

  /** GET /api/coveringLetterController/selectedTotal */
  getSelectedTotal(): Observable<number> {
    return this.http.get<number>('/api/coveringLetterController/selectedTotal');
  }

  /** GET /api/coveringLetterController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/coveringLetterController/toDate');
  }
}
