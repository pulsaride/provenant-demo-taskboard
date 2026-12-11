// Typed client of the REST endpoints that replace the JSF backing bean `rosterController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RosterControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/rosterController/completeRoster */
  getCompleteRoster(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/rosterController/completeRoster', { params: query(params) });
  }

  /** GET /api/rosterController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/rosterController/items');
  }
}
