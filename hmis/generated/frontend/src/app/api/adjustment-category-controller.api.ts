// Typed client of the REST endpoints that replace the JSF backing bean `adjustmentCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdjustmentCategoryControllerDeleteRequest, AdjustmentCategoryControllerPrepareAddRequest, AdjustmentCategoryControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AdjustmentCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/adjustmentCategoryController/delete */
  delete(body: AdjustmentCategoryControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/adjustmentCategoryController/delete', body);
  }

  /** POST /api/adjustmentCategoryController/prepareAdd */
  prepareAdd(body: AdjustmentCategoryControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/adjustmentCategoryController/prepareAdd', body);
  }

  /** POST /api/adjustmentCategoryController/saveSelected */
  saveSelected(body: AdjustmentCategoryControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/adjustmentCategoryController/saveSelected', body);
  }
}
