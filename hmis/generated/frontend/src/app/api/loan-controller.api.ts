// Typed client of the REST endpoints that replace the JSF backing bean `loanController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoanControllerDeleteRequest, LoanControllerPrepareAddRequest, LoanControllerSaveSelectedRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class LoanControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/loanController/delete */
  delete(body: LoanControllerDeleteRequest): Observable<void> {
    return this.http.post<void>('/api/loanController/delete', body);
  }

  /** GET /api/loanController/interestCalculationTypes */
  getInterestCalculationTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/loanController/interestCalculationTypes');
  }

  /** POST /api/loanController/prepareAdd */
  prepareAdd(body: LoanControllerPrepareAddRequest): Observable<void> {
    return this.http.post<void>('/api/loanController/prepareAdd', body);
  }

  /** POST /api/loanController/saveSelected */
  saveSelected(body: LoanControllerSaveSelectedRequest): Observable<void> {
    return this.http.post<void>('/api/loanController/saveSelected', body);
  }
}
