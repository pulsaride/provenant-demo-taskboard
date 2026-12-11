// Typed client of the REST endpoints that replace the JSF backing bean `pharmaceuticalItemTypeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PharmaceuticalItemTypeControllerDeleteRequest, PharmaceuticalItemTypeControllerPrepareAddRequest, PharmaceuticalItemTypeControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PharmaceuticalItemTypeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/pharmaceuticalItemTypeController/delete */
  delete(body: PharmaceuticalItemTypeControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/pharmaceuticalItemTypeController/delete', body);
  }

  /** POST /api/pharmaceuticalItemTypeController/prepareAdd */
  prepareAdd(body: PharmaceuticalItemTypeControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/pharmaceuticalItemTypeController/prepareAdd', body);
  }

  /** POST /api/pharmaceuticalItemTypeController/saveSelected */
  saveSelected(body: PharmaceuticalItemTypeControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/pharmaceuticalItemTypeController/saveSelected', body);
  }
}
