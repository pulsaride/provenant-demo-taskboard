// Typed client of the REST endpoints that replace the JSF backing bean `paysheetComponentSystemController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaysheetComponentSystemControllerPrepareAddRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class PaysheetComponentSystemControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/paysheetComponentSystemController/prepareAdd */
  prepareAdd(body: PaysheetComponentSystemControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/paysheetComponentSystemController/prepareAdd', body);
  }
}
