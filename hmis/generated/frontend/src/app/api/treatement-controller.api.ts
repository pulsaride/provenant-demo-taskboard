// Typed client of the REST endpoints that replace the JSF backing bean `treatementController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TreatementControllerDeleteRequest, TreatementControllerPrepareAddRequest, TreatementControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class TreatementControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/treatementController/delete */
  delete(body: TreatementControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/treatementController/delete', body);
  }

  /** POST /api/treatementController/prepareAdd */
  prepareAdd(body: TreatementControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/treatementController/prepareAdd', body);
  }

  /** POST /api/treatementController/saveSelected */
  saveSelected(body: TreatementControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/treatementController/saveSelected', body);
  }
}
