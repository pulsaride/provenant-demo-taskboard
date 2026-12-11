// Typed client of the REST endpoints that replace the JSF backing bean `opdTabPreBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdTabPreBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/opdTabPreBillController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/opdTabPreBillController/comment');
  }

  /** GET /api/opdTabPreBillController/discount */
  getDiscount(): Observable<number> {
    return this.http.get<number>('/api/opdTabPreBillController/discount');
  }

  /** GET /api/opdTabPreBillController/netTotal */
  getNetTotal(): Observable<number> {
    return this.http.get<number>('/api/opdTabPreBillController/netTotal');
  }

  /** GET /api/opdTabPreBillController/total */
  getTotal(): Observable<number> {
    return this.http.get<number>('/api/opdTabPreBillController/total');
  }
}
