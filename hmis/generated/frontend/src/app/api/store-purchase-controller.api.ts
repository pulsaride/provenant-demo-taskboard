// Typed client of the REST endpoints that replace the JSF backing bean `storePurchaseController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class StorePurchaseControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/storePurchaseController/frmDate */
  getFrmDate(): Observable<string> {
    return this.http.get<string>('/api/storePurchaseController/frmDate');
  }

  /** POST /api/storePurchaseController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/storePurchaseController/makeNull', null);
  }

  /** GET /api/storePurchaseController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/storePurchaseController/toDate');
  }

  /** GET /api/storePurchaseController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/storePurchaseController/total');
  }
}
