// Typed client of the REST endpoints that replace the JSF backing bean `shiftController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ShiftControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/shiftController/checked */
  getChecked(): Observable<boolean> {
    return this.http.get<boolean>('/api/shiftController/checked');
  }

  /** GET /api/shiftController/completeShift */
  getCompleteShift(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/shiftController/completeShift', { params: query(params) });
  }

  /** POST /api/shiftController/prepareAdd */
  prepareAdd(): Observable<void> {
    return this.http.post<void>('/api/shiftController/prepareAdd', null);
  }
}
