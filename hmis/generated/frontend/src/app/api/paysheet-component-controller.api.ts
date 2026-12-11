// Typed client of the REST endpoints that replace the JSF backing bean `paysheetComponentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaysheetComponentControllerPrepareAddRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PaysheetComponentControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/paysheetComponentController/prepareAdd */
  prepareAdd(body: PaysheetComponentControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/paysheetComponentController/prepareAdd', body);
  }
}
