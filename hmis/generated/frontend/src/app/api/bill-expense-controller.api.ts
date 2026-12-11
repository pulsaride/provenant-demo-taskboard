// Typed client of the REST endpoints that replace the JSF backing bean `billExpenseController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillExpenseControllerDeleteRequest, BillExpenseControllerPrepareAddRequest, BillExpenseControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BillExpenseControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/billExpenseController/delete */
  delete(body: BillExpenseControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/billExpenseController/delete', body);
  }

  /** POST /api/billExpenseController/navigateToManageBillExpenses */
  navigateToManageBillExpenses(): Observable<void> {
    return this.http.post<void>('/api/billExpenseController/navigateToManageBillExpenses', null);
  }

  /** POST /api/billExpenseController/prepareAdd */
  prepareAdd(body: BillExpenseControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/billExpenseController/prepareAdd', body);
  }

  /** POST /api/billExpenseController/saveSelected */
  saveSelected(body: BillExpenseControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/billExpenseController/saveSelected', body);
  }
}
