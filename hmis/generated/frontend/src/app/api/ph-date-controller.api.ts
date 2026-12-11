// Typed client of the REST endpoints that replace the JSF backing bean `phDateController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PhDateControllerDeleteRequest, PhDateControllerPrepareAddRequest, PhDateControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PhDateControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/phDateController/delete */
  delete(body: PhDateControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/phDateController/delete', body);
  }

  /** GET /api/phDateController/frDate */
  getFrDate(): Observable<string> {
    return this.http.get<string>('/api/phDateController/frDate');
  }

  /** POST /api/phDateController/prepareAdd */
  prepareAdd(body: PhDateControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/phDateController/prepareAdd', body);
  }

  /** POST /api/phDateController/saveSelected */
  saveSelected(body: PhDateControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/phDateController/saveSelected', body);
  }

  /** GET /api/phDateController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/phDateController/toDate');
  }
}
