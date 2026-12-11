// Typed client of the REST endpoints that replace the JSF backing bean `commonReportItemController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class CommonReportItemControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/commonReportItemController/bulkPageNo */
  getBulkPageNo(): Observable<number> {
    return this.http.get<number>('/api/commonReportItemController/bulkPageNo');
  }

  /** GET /api/commonReportItemController/showBorders */
  getShowBorders(): Observable<boolean> {
    return this.http.get<boolean>('/api/commonReportItemController/showBorders');
  }
}
