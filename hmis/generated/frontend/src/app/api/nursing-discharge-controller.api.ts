// Typed client of the REST endpoints that replace the JSF backing bean `nursingDischargeController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NursingDischargeControllerCancelNursingDischargeRequest, NursingDischargeControllerConfirmNursingDischargeRequest, NursingDischargeControllerLoadPendingLabInvestigationsRequest, NursingDischargeControllerLoadPendingPharmacyItemsRequest, NursingDischargeControllerPendingLabInvestigationsView, NursingDischargeControllerPendingPharmacyItemsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class NursingDischargeControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/nursingDischargeController/cancelNursingDischarge */
  cancelNursingDischarge(body: NursingDischargeControllerCancelNursingDischargeRequest): Observable<void> {
    return this.http.post<void>('/api/nursingDischargeController/cancelNursingDischarge', body);
  }

  /** POST /api/nursingDischargeController/cancelPhysicalDischarge */
  cancelPhysicalDischarge(): Observable<void> {
    return this.http.post<void>('/api/nursingDischargeController/cancelPhysicalDischarge', null);
  }

  /** POST /api/nursingDischargeController/confirmNursingDischarge */
  confirmNursingDischarge(body: NursingDischargeControllerConfirmNursingDischargeRequest): Observable<void> {
    return this.http.post<void>('/api/nursingDischargeController/confirmNursingDischarge', body);
  }

  /** POST /api/nursingDischargeController/confirmPhysicalDischarge */
  confirmPhysicalDischarge(): Observable<void> {
    return this.http.post<void>('/api/nursingDischargeController/confirmPhysicalDischarge', null);
  }

  /** POST /api/nursingDischargeController/loadPendingLabInvestigations */
  loadPendingLabInvestigations(body: NursingDischargeControllerLoadPendingLabInvestigationsRequest): Observable<void> {
    return this.http.post<void>('/api/nursingDischargeController/loadPendingLabInvestigations', body);
  }

  /** POST /api/nursingDischargeController/loadPendingPharmacyItems */
  loadPendingPharmacyItems(body: NursingDischargeControllerLoadPendingPharmacyItemsRequest): Observable<void> {
    return this.http.post<void>('/api/nursingDischargeController/loadPendingPharmacyItems', body);
  }

  /** GET /api/nursingDischargeController/pendingLabInvestigations */
  getPendingLabInvestigations(): Observable<NursingDischargeControllerPendingLabInvestigationsView[]> {
    return this.http.get<NursingDischargeControllerPendingLabInvestigationsView[]>('/api/nursingDischargeController/pendingLabInvestigations');
  }

  /** GET /api/nursingDischargeController/pendingPharmacyItems */
  getPendingPharmacyItems(): Observable<NursingDischargeControllerPendingPharmacyItemsView[]> {
    return this.http.get<NursingDischargeControllerPendingPharmacyItemsView[]>('/api/nursingDischargeController/pendingPharmacyItems');
  }
}
