// Typed client of the REST endpoints that replace the JSF backing bean `opdRawTextBillController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class OpdRawTextBillControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/opdRawTextBillController/formLengthLines */
  getFormLengthLines(): Observable<number> {
    return this.http.get<number>('/api/opdRawTextBillController/formLengthLines');
  }

  /** GET /api/opdRawTextBillController/leftMarginColumns */
  getLeftMarginColumns(): Observable<number> {
    return this.http.get<number>('/api/opdRawTextBillController/leftMarginColumns');
  }

  /** GET /api/opdRawTextBillController/rightBorderColumn */
  getRightBorderColumn(): Observable<number> {
    return this.http.get<number>('/api/opdRawTextBillController/rightBorderColumn');
  }

  /** GET /api/opdRawTextBillController/topMarginLines */
  getTopMarginLines(): Observable<number> {
    return this.http.get<number>('/api/opdRawTextBillController/topMarginLines');
  }
}
