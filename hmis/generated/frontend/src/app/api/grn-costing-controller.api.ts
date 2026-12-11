// Typed client of the REST endpoints that replace the JSF backing bean `grnCostingController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class GrnCostingControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/grnCostingController/difference */
  getDifference(): Observable<number> {
    return this.http.get<number>('/api/grnCostingController/difference');
  }

  /** GET /api/grnCostingController/insTotal */
  getInsTotal(): Observable<number> {
    return this.http.get<number>('/api/grnCostingController/insTotal');
  }
}
