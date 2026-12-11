// Typed client of the REST endpoints that replace the JSF backing bean `variantAdjustment`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class VariantAdjustmentApi {
  private readonly http = inject(HttpClient);

  /** POST /api/variantAdjustment/onlyVariantItemBySystemStock */
  onlyVariantItemBySystemStock(): Observable<void> {
    return this.http.post<void>('/api/variantAdjustment/onlyVariantItemBySystemStock', null);
  }
}
