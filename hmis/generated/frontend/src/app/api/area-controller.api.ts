// Typed client of the REST endpoints that replace the JSF backing bean `areaController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AreaControllerDeleteRequest, AreaControllerPrepareAddRequest, AreaControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AreaControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/areaController/completeArea */
  getCompleteArea(params: { query?: string | null } = {}): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/areaController/completeArea', { params: query(params) });
  }

  /** POST /api/areaController/delete */
  delete(body: AreaControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/areaController/delete', body);
  }

  /** POST /api/areaController/prepareAdd */
  prepareAdd(body: AreaControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/areaController/prepareAdd', body);
  }

  /** POST /api/areaController/saveSelected */
  saveSelected(body: AreaControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/areaController/saveSelected', body);
  }
}
