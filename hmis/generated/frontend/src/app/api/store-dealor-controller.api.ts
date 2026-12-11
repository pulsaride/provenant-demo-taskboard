// Typed client of the REST endpoints that replace the JSF backing bean `storeDealorController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreDealorControllerDeleteRequest, StoreDealorControllerPrepareAddRequest, StoreDealorControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreDealorControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeDealorController/delete */
  delete(body: StoreDealorControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/storeDealorController/delete', body);
  }

  /** POST /api/storeDealorController/prepareAdd */
  prepareAdd(body: StoreDealorControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/storeDealorController/prepareAdd', body);
  }

  /** POST /api/storeDealorController/saveSelected */
  saveSelected(body: StoreDealorControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/storeDealorController/saveSelected', body);
  }
}
