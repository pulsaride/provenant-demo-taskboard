// Typed client of the REST endpoints that replace the JSF backing bean `serviceFeeEdit`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ServiceFeeEditApi {
  private readonly http = inject(HttpClient);

  /** GET /api/serviceFeeEdit/billItemNetTotal */
  getBillItemNetTotal(): Observable<number> {
    return this.http.get<number>('/api/serviceFeeEdit/billItemNetTotal');
  }

  /** GET /api/serviceFeeEdit/billNetTotal */
  getBillNetTotal(): Observable<number> {
    return this.http.get<number>('/api/serviceFeeEdit/billNetTotal');
  }
}
