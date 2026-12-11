// Typed client of the REST endpoints that replace the JSF backing bean `fingerPrintRecordController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FingerPrintRecordControllerCreateFingerPrintRecordTableCreatedAtRequest, FingerPrintRecordControllerCreateFingerPrintRecordTableSiftDateRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class FingerPrintRecordControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/fingerPrintRecordController/createFingerPrintRecordTableCreatedAt */
  createFingerPrintRecordTableCreatedAt(body: FingerPrintRecordControllerCreateFingerPrintRecordTableCreatedAtRequest): Observable<void> {
    return this.http.post<void>('/api/fingerPrintRecordController/createFingerPrintRecordTableCreatedAt', body);
  }

  /** POST /api/fingerPrintRecordController/createFingerPrintRecordTableSiftDate */
  createFingerPrintRecordTableSiftDate(body: FingerPrintRecordControllerCreateFingerPrintRecordTableSiftDateRequest): Observable<void> {
    return this.http.post<void>('/api/fingerPrintRecordController/createFingerPrintRecordTableSiftDate', body);
  }

  /** GET /api/fingerPrintRecordController/dayTypes */
  getDayTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/fingerPrintRecordController/dayTypes');
  }

  /** GET /api/fingerPrintRecordController/fingerPrintRecordType */
  getFingerPrintRecordType(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/fingerPrintRecordController/fingerPrintRecordType');
  }

  /** GET /api/fingerPrintRecordController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/fingerPrintRecordController/fromDate');
  }

  /** GET /api/fingerPrintRecordController/timeses */
  getTimeses(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/fingerPrintRecordController/timeses');
  }

  /** GET /api/fingerPrintRecordController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/fingerPrintRecordController/toDate');
  }
}
