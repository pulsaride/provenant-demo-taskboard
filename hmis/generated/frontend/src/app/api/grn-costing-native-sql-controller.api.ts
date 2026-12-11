// Typed client of the REST endpoints that replace the JSF backing bean `grnCostingNativeSqlController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class GrnCostingNativeSqlControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/grnCostingNativeSqlController/difference */
  getDifference(): Observable<number> {
    return this.http.get<number>('/api/grnCostingNativeSqlController/difference');
  }

  /** GET /api/grnCostingNativeSqlController/duplicateComment */
  getDuplicateComment(): Observable<string> {
    return this.http.get<string>('/api/grnCostingNativeSqlController/duplicateComment');
  }

  /** GET /api/grnCostingNativeSqlController/insTotal */
  getInsTotal(): Observable<number> {
    return this.http.get<number>('/api/grnCostingNativeSqlController/insTotal');
  }

  /** POST /api/grnCostingNativeSqlController/navigateToResiveCostingWithSaveApprove */
  navigateToResiveCostingWithSaveApprove(): Observable<void> {
    return this.http.post<void>('/api/grnCostingNativeSqlController/navigateToResiveCostingWithSaveApprove', null);
  }
}
