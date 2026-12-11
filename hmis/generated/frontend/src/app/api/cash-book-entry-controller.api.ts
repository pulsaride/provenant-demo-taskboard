// Typed client of the REST endpoints that replace the JSF backing bean `cashBookEntryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CashBookEntryControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/cashBookEntryController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/cashBookEntryController/fromDate');
  }

  /** GET /api/cashBookEntryController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/cashBookEntryController/toDate');
  }
}
