// Typed client of the REST endpoints that replace the JSF backing bean `discardCategoryController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DiscardCategoryControllerDeleteRequest, DiscardCategoryControllerPrepareAddRequest, DiscardCategoryControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class DiscardCategoryControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/discardCategoryController/delete */
  delete(body: DiscardCategoryControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/discardCategoryController/delete', body);
  }

  /** POST /api/discardCategoryController/prepareAdd */
  prepareAdd(body: DiscardCategoryControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/discardCategoryController/prepareAdd', body);
  }

  /** POST /api/discardCategoryController/saveSelected */
  saveSelected(body: DiscardCategoryControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/discardCategoryController/saveSelected', body);
  }
}
