// Typed client of the REST endpoints that replace the JSF backing bean `bhtEditController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BhtEditControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/bhtEditController/cancelBht */
  cancelBht(body: string): Observable<void> {
    return this.http.post<void>('/api/bhtEditController/cancelBht', body);
  }

  /** GET /api/bhtEditController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/bhtEditController/comment');
  }

  /** POST /api/bhtEditController/listnerForPaymentMethodChange */
  listnerForPaymentMethodChange(): Observable<void> {
    return this.http.post<void>('/api/bhtEditController/listnerForPaymentMethodChange', null);
  }

  /** POST /api/bhtEditController/navigateToCancelAdmission */
  navigateToCancelAdmission(): Observable<void> {
    return this.http.post<void>('/api/bhtEditController/navigateToCancelAdmission', null);
  }

  /** POST /api/bhtEditController/navigateToEditPaymentDetails */
  navigateToEditPaymentDetails(): Observable<void> {
    return this.http.post<void>('/api/bhtEditController/navigateToEditPaymentDetails', null);
  }

  /** POST /api/bhtEditController/navigateToManageAllergies */
  navigateToManageAllergies(): Observable<void> {
    return this.http.post<void>('/api/bhtEditController/navigateToManageAllergies', null);
  }

  /** POST /api/bhtEditController/prepereForNew */
  prepereForNew(): Observable<void> {
    return this.http.post<void>('/api/bhtEditController/prepereForNew', null);
  }
}
