// Typed client of the REST endpoints that replace the JSF backing bean `billDeptIdEditorController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillDeptIdEditorControllerBillsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BillDeptIdEditorControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/billDeptIdEditorController/bills */
  getBills(): Observable<BillDeptIdEditorControllerBillsView[]> {
    return this.http.get<BillDeptIdEditorControllerBillsView[]>('/api/billDeptIdEditorController/bills');
  }

  /** POST /api/billDeptIdEditorController/navigateToBillDeptIdEditor */
  navigateToBillDeptIdEditor(): Observable<void> {
    return this.http.post<void>('/api/billDeptIdEditorController/navigateToBillDeptIdEditor', null);
  }
}
