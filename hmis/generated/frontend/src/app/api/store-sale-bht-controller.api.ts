// Typed client of the REST endpoints that replace the JSF backing bean `storeSaleBhtController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StoreSaleBhtControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storeSaleBhtController/qty */
  getQty(): Observable<number> {
    return this.http.get<number>('/api/storeSaleBhtController/qty');
  }
}
