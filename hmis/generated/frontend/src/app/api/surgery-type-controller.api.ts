// Typed client of the REST endpoints that replace the JSF backing bean `surgeryTypeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SurgeryTypeControllerDeleteRequest, SurgeryTypeControllerPrepareAddRequest, SurgeryTypeControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SurgeryTypeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/surgeryTypeController/delete */
  delete(body: SurgeryTypeControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/surgeryTypeController/delete', body);
  }

  /** GET /api/surgeryTypeController/items */
  getItems(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/surgeryTypeController/items');
  }

  /** POST /api/surgeryTypeController/prepareAdd */
  prepareAdd(body: SurgeryTypeControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/surgeryTypeController/prepareAdd', body);
  }

  /** POST /api/surgeryTypeController/saveSelected */
  saveSelected(body: SurgeryTypeControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/surgeryTypeController/saveSelected', body);
  }
}
