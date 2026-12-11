// Typed client of the REST endpoints that replace the JSF backing bean `historicalRecordController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HistoricalRecordType } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class HistoricalRecordControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/historicalRecordController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/historicalRecordController/fromDate');
  }

  /** GET /api/historicalRecordController/historicalRecordType */
  getHistoricalRecordType(): Observable<HistoricalRecordType> {
    return this.http.get<HistoricalRecordType>('/api/historicalRecordController/historicalRecordType');
  }

  /** GET /api/historicalRecordController/historicalRecordTypes */
  getHistoricalRecordTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/historicalRecordController/historicalRecordTypes');
  }

  /** POST /api/historicalRecordController/navigateToHistoricalRecordGenerate */
  navigateToHistoricalRecordGenerate(): Observable<void> {
    return this.http.post<void>('/api/historicalRecordController/navigateToHistoricalRecordGenerate', null);
  }

  /** POST /api/historicalRecordController/navigateToHistoricalRecordList */
  navigateToHistoricalRecordList(): Observable<void> {
    return this.http.post<void>('/api/historicalRecordController/navigateToHistoricalRecordList', null);
  }

  /** POST /api/historicalRecordController/processCreateHistoricalRecord */
  processCreateHistoricalRecord(body: HistoricalRecordType): Observable<void> {
    return this.http.post<void>('/api/historicalRecordController/processCreateHistoricalRecord', body);
  }

  /** GET /api/historicalRecordController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/historicalRecordController/toDate');
  }
}
