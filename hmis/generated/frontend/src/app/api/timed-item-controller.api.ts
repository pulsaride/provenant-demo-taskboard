// Typed client of the REST endpoints that replace the JSF backing bean `timedItemController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TimedItemControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/timedItemController/billedAs */
  getBilledAs(): Observable<boolean> {
    return this.http.get<boolean>('/api/timedItemController/billedAs');
  }

  /** GET /api/timedItemController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/timedItemController/institutionDepatrments');
  }

  /** GET /api/timedItemController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/timedItemController/items');
  }

  /** POST /api/timedItemController/prepareAdd */
  prepareAdd(): Observable<void> {
    return this.http.post<void>('/api/timedItemController/prepareAdd', null);
  }

  /** GET /api/timedItemController/reportedAs */
  getReportedAs(): Observable<boolean> {
    return this.http.get<boolean>('/api/timedItemController/reportedAs');
  }
}
