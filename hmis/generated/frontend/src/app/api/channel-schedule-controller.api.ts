// Typed client of the REST endpoints that replace the JSF backing bean `channelScheduleController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChannelScheduleControllerHospitalFeeDTOsView, ChannelScheduleControllerUpdateSelectedHospitalFeesRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class ChannelScheduleControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/channelScheduleController/departments */
  getDepartments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/channelScheduleController/departments');
  }

  /** GET /api/channelScheduleController/effectiveDate */
  getEffectiveDate(): Observable<string> {
    return this.http.get<string>('/api/channelScheduleController/effectiveDate');
  }

  /** GET /api/channelScheduleController/feeChangeStaff */
  getFeeChangeStaff(): Observable<boolean> {
    return this.http.get<boolean>('/api/channelScheduleController/feeChangeStaff');
  }

  /** GET /api/channelScheduleController/hospitalFeeDTOs */
  getHospitalFeeDTOs(): Observable<ChannelScheduleControllerHospitalFeeDTOsView[]> {
    return this.http.get<ChannelScheduleControllerHospitalFeeDTOsView[]>('/api/channelScheduleController/hospitalFeeDTOs');
  }

  /** GET /api/channelScheduleController/institutionDepatrments */
  getInstitutionDepatrments(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/channelScheduleController/institutionDepatrments');
  }

  /** POST /api/channelScheduleController/loadHospitalFeeDTOs */
  loadHospitalFeeDTOs(): Observable<void> {
    return this.http.post<void>('/api/channelScheduleController/loadHospitalFeeDTOs', null);
  }

  /** POST /api/channelScheduleController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/channelScheduleController/makeNull', null);
  }

  /** POST /api/channelScheduleController/navigateToBulkHospitalFeeEdit */
  navigateToBulkHospitalFeeEdit(): Observable<void> {
    return this.http.post<void>('/api/channelScheduleController/navigateToBulkHospitalFeeEdit', null);
  }

  /** POST /api/channelScheduleController/navigateToChannelSchedule */
  navigateToChannelSchedule(): Observable<void> {
    return this.http.post<void>('/api/channelScheduleController/navigateToChannelSchedule', null);
  }

  /** POST /api/channelScheduleController/navigateToChannelScheduleManagement */
  navigateToChannelScheduleManagement(): Observable<void> {
    return this.http.post<void>('/api/channelScheduleController/navigateToChannelScheduleManagement', null);
  }

  /** POST /api/channelScheduleController/navigateToListRetiredChannelSchedules */
  navigateToListRetiredChannelSchedules(): Observable<void> {
    return this.http.post<void>('/api/channelScheduleController/navigateToListRetiredChannelSchedules', null);
  }

  /** GET /api/channelScheduleController/newHospitalFee */
  getNewHospitalFee(): Observable<number> {
    return this.http.get<number>('/api/channelScheduleController/newHospitalFee');
  }

  /** GET /api/channelScheduleController/newHospitalForeignerFee */
  getNewHospitalForeignerFee(): Observable<number> {
    return this.http.get<number>('/api/channelScheduleController/newHospitalForeignerFee');
  }

  /** POST /api/channelScheduleController/resetSessionNumbers */
  resetSessionNumbers(): Observable<void> {
    return this.http.post<void>('/api/channelScheduleController/resetSessionNumbers', null);
  }

  /** GET /api/channelScheduleController/sessionStartingDate */
  getSessionStartingDate(): Observable<string> {
    return this.http.get<string>('/api/channelScheduleController/sessionStartingDate');
  }

  /** POST /api/channelScheduleController/updateSelectedHospitalFees */
  updateSelectedHospitalFees(body: ChannelScheduleControllerUpdateSelectedHospitalFeesRequest): Observable<void> {
    return this.http.post<void>('/api/channelScheduleController/updateSelectedHospitalFees', body);
  }
}
