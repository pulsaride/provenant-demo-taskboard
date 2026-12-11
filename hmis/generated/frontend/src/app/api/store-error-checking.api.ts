// Typed client of the REST endpoints that replace the JSF backing bean `storeErrorChecking`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreErrorCheckingApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeErrorChecking/calculatedStock */
  getCalculatedStock(): Observable<number> {
    return this.http.get<number>('/api/storeErrorChecking/calculatedStock');
  }

  /** GET /api/storeErrorChecking/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/storeErrorChecking/fromDate');
  }

  /** GET /api/storeErrorChecking/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/storeErrorChecking/toDate');
  }
}
