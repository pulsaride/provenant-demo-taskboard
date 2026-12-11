// Typed client of the REST endpoints that replace the JSF backing bean `itemApplicationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ItemApplicationControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/itemApplicationController/reloadItems */
  reloadItems(): Observable<void> {
    return this.http.post<void>('/api/itemApplicationController/reloadItems', null);
  }
}
