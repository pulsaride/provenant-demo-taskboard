// Typed client of the REST endpoints that replace the JSF backing bean `feeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class FeeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/feeController/navigateToAdminFee */
  navigateToAdminFee(): Observable<void> {
    return this.http.post<void>('/api/feeController/navigateToAdminFee', null);
  }
}
