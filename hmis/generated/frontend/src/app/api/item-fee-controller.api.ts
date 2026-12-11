// Typed client of the REST endpoints that replace the JSF backing bean `itemFeeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ItemFeeControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/itemFeeController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/itemFeeController/institutionDepatrments');
  }
}
