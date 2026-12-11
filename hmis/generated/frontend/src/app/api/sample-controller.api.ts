// Typed client of the REST endpoints that replace the JSF backing bean `sampleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SampleControllerDeleteRequest, SampleControllerPrepareAddRequest, SampleControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class SampleControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/sampleController/delete */
  delete(body: SampleControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/sampleController/delete', body);
  }

  /** POST /api/sampleController/navigateToEditItem */
  navigateToEditItem(): Observable<void> {
    return this.http.post<void>('/api/sampleController/navigateToEditItem', null);
  }

  /** POST /api/sampleController/navigateToManageSpecimens */
  navigateToManageSpecimens(): Observable<void> {
    return this.http.post<void>('/api/sampleController/navigateToManageSpecimens', null);
  }

  /** POST /api/sampleController/prepareAdd */
  prepareAdd(body: SampleControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/sampleController/prepareAdd', body);
  }

  /** POST /api/sampleController/saveSelected */
  saveSelected(body: SampleControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/sampleController/saveSelected', body);
  }
}
