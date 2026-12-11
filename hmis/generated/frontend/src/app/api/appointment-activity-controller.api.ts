// Typed client of the REST endpoints that replace the JSF backing bean `appointmentActivityController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppointmentActivityControllerAddAppointmentActivityRequest, AppointmentActivityControllerDeleteAppointMentActivityRequest, AppointmentActivityControllerSaveCurrentRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AppointmentActivityControllerApi {
  private readonly http = inject(HttpClient);

  /** POST /api/appointmentActivityController/addAppointmentActivity */
  addAppointmentActivity(body: AppointmentActivityControllerAddAppointmentActivityRequest): Observable<void> {
    return this.http.post<void>('/api/appointmentActivityController/addAppointmentActivity', body);
  }

  /** POST /api/appointmentActivityController/deleteAppointMentActivity */
  deleteAppointMentActivity(body: AppointmentActivityControllerDeleteAppointMentActivityRequest): Observable<void> {
    return this.http.post<void>('/api/appointmentActivityController/deleteAppointMentActivity', body);
  }

  /** POST /api/appointmentActivityController/navigateToManageAppointmentActivities */
  navigateToManageAppointmentActivities(): Observable<void> {
    return this.http.post<void>('/api/appointmentActivityController/navigateToManageAppointmentActivities', null);
  }

  /** POST /api/appointmentActivityController/saveCurrent */
  saveCurrent(body: AppointmentActivityControllerSaveCurrentRequest): Observable<void> {
    return this.http.post<void>('/api/appointmentActivityController/saveCurrent', body);
  }
}
