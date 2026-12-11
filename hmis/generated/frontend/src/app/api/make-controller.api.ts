// Typed client of the REST endpoints that replace the JSF backing bean `makeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MakeControllerCreateRequest, MakeControllerSelectedView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MakeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/makeController/create */
  create(body: MakeControllerCreateRequest): Observable<void> {
    return this.http.post<void>('/api/makeController/create', body);
  }

  /** POST /api/makeController/destroy */
  destroy(): Observable<void> {
    return this.http.post<void>('/api/makeController/destroy', null);
  }

  /** GET /api/makeController/selected */
  getSelected(): Observable<MakeControllerSelectedView> {
    return this.http.get<MakeControllerSelectedView>('/api/makeController/selected');
  }
}
