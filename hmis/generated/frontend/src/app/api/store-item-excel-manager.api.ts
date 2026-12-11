// Typed client of the REST endpoints that replace the JSF backing bean `storeItemExcelManager`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreItemExcelManagerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/storeItemExcelManager/importToExcelWithCategory */
  importToExcelWithCategory(): Observable<void> {
    return this.http.post<void>('/api/storeItemExcelManager/importToExcelWithCategory', null);
  }

  /** POST /api/storeItemExcelManager/importToExcelWithStock */
  importToExcelWithStock(): Observable<void> {
    return this.http.post<void>('/api/storeItemExcelManager/importToExcelWithStock', null);
  }
}
