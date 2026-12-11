// Typed client of the REST endpoints that replace the JSF backing bean `inpatientPharmacyItemMovementController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InpatientPharmacyItemMovementControllerItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InpatientPharmacyItemMovementControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inpatientPharmacyItemMovementController/cancelledValueTotal */
  getCancelledValueTotal(): Observable<number> {
    return this.http.get<number>('/api/inpatientPharmacyItemMovementController/cancelledValueTotal');
  }

  /** GET /api/inpatientPharmacyItemMovementController/directIssueValueTotal */
  getDirectIssueValueTotal(): Observable<number> {
    return this.http.get<number>('/api/inpatientPharmacyItemMovementController/directIssueValueTotal');
  }

  /** GET /api/inpatientPharmacyItemMovementController/items */
  getItems(): Observable<InpatientPharmacyItemMovementControllerItemsView[]> {
    return this.http.get<InpatientPharmacyItemMovementControllerItemsView[]>('/api/inpatientPharmacyItemMovementController/items');
  }

  /** POST /api/inpatientPharmacyItemMovementController/navigateToItemMovementSummaryForAdmission */
  navigateToItemMovementSummaryForAdmission(): Observable<void> {
    return this.http.post<void>('/api/inpatientPharmacyItemMovementController/navigateToItemMovementSummaryForAdmission', null);
  }

  /** POST /api/inpatientPharmacyItemMovementController/navigateToItemMovementSummaryFromPharmacy */
  navigateToItemMovementSummaryFromPharmacy(): Observable<void> {
    return this.http.post<void>('/api/inpatientPharmacyItemMovementController/navigateToItemMovementSummaryFromPharmacy', null);
  }

  /** GET /api/inpatientPharmacyItemMovementController/netValueTotal */
  getNetValueTotal(): Observable<number> {
    return this.http.get<number>('/api/inpatientPharmacyItemMovementController/netValueTotal');
  }

  /** GET /api/inpatientPharmacyItemMovementController/requestIssueValueTotal */
  getRequestIssueValueTotal(): Observable<number> {
    return this.http.get<number>('/api/inpatientPharmacyItemMovementController/requestIssueValueTotal');
  }

  /** GET /api/inpatientPharmacyItemMovementController/returnValueTotal */
  getReturnValueTotal(): Observable<number> {
    return this.http.get<number>('/api/inpatientPharmacyItemMovementController/returnValueTotal');
  }
}
