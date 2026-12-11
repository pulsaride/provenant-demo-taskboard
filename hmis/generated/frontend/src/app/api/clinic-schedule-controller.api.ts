// Typed client of the REST endpoints that replace the JSF backing bean `clinicScheduleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ClinicScheduleControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/clinicScheduleController/additionalItemsAddedForCurrentSession */
  getAdditionalItemsAddedForCurrentSession(): Observable<ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView[]> {
    return this.http.get<ClinicScheduleControllerAdditionalItemsAddedForCurrentSessionView[]>('/api/clinicScheduleController/additionalItemsAddedForCurrentSession');
  }

  /** GET /api/clinicScheduleController/departments */
  getDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/clinicScheduleController/departments');
  }

  /** GET /api/clinicScheduleController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/clinicScheduleController/institutionDepatrments');
  }

  /** POST /api/clinicScheduleController/navigateToChannelScheduleManagement */
  navigateToChannelScheduleManagement(): Observable<void> {
    return this.http.post<void>('/api/clinicScheduleController/navigateToChannelScheduleManagement', null);
  }

  /** POST /api/clinicScheduleController/navigateToClinicSchedule */
  navigateToClinicSchedule(): Observable<void> {
    return this.http.post<void>('/api/clinicScheduleController/navigateToClinicSchedule', null);
  }
}
