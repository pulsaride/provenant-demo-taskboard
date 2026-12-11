// Typed client of the REST endpoints that replace the JSF backing bean `relationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RelationControllerDeleteRequest, RelationControllerFillItemsRequest, RelationControllerPrepareAddRequest, RelationControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class RelationControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/relationController/create */
  create(): Observable<void> {
    return this.http.post<void>('/api/relationController/create', null);
  }

  /** POST /api/relationController/delete */
  delete(body: RelationControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/relationController/delete', body);
  }

  /** POST /api/relationController/destroy */
  destroy(): Observable<void> {
    return this.http.post<void>('/api/relationController/destroy', null);
  }

  /** POST /api/relationController/fillItems */
  fillItems(body: RelationControllerFillItemsRequest): Observable<void> {
    return this.http.post<void>('/api/relationController/fillItems', body);
  }

  /** POST /api/relationController/prepareAdd */
  prepareAdd(body: RelationControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/relationController/prepareAdd', body);
  }

  /** POST /api/relationController/saveSelected */
  saveSelected(body: RelationControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/relationController/saveSelected', body);
  }

  /** POST /api/relationController/update */
  update(): Observable<void> {
    return this.http.post<void>('/api/relationController/update', null);
  }
}
