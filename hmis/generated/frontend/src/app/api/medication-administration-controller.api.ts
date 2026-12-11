// Typed client of the REST endpoints that replace the JSF backing bean `medicationAdministrationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MedicationAdministrationControllerAdministeringCfvView, MedicationAdministrationControllerRecordToRetireView, MedicationAdministrationStatus } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class MedicationAdministrationControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/medicationAdministrationController/administerComments */
  getAdministerComments(): Observable<string> {
    return this.http.get<string>('/api/medicationAdministrationController/administerComments');
  }

  /** GET /api/medicationAdministrationController/administerQty */
  getAdministerQty(): Observable<number> {
    return this.http.get<number>('/api/medicationAdministrationController/administerQty');
  }

  /** GET /api/medicationAdministrationController/administerStatus */
  getAdministerStatus(): Observable<MedicationAdministrationStatus> {
    return this.http.get<MedicationAdministrationStatus>('/api/medicationAdministrationController/administerStatus');
  }

  /** GET /api/medicationAdministrationController/administeringCfv */
  getAdministeringCfv(): Observable<MedicationAdministrationControllerAdministeringCfvView> {
    return this.http.get<MedicationAdministrationControllerAdministeringCfvView>('/api/medicationAdministrationController/administeringCfv');
  }

  /** GET /api/medicationAdministrationController/administrationStatuses */
  getAdministrationStatuses(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/medicationAdministrationController/administrationStatuses');
  }

  /** GET /api/medicationAdministrationController/recordToRetire */
  getRecordToRetire(): Observable<MedicationAdministrationControllerRecordToRetireView> {
    return this.http.get<MedicationAdministrationControllerRecordToRetireView>('/api/medicationAdministrationController/recordToRetire');
  }

  /** GET /api/medicationAdministrationController/retireReason */
  getRetireReason(): Observable<string> {
    return this.http.get<string>('/api/medicationAdministrationController/retireReason');
  }
}
