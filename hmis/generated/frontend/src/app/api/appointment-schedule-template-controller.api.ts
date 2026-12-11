// Typed client of the REST endpoints that replace the JSF backing bean `appointmentScheduleTemplateController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppointmentScheduleTemplateControllerCurrentOverrideView, AppointmentScheduleTemplateControllerDateOverridesView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AppointmentScheduleTemplateControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/appointmentScheduleTemplateController/currentOverride */
  getCurrentOverride(): Observable<AppointmentScheduleTemplateControllerCurrentOverrideView> {
    return this.http.get<AppointmentScheduleTemplateControllerCurrentOverrideView>('/api/appointmentScheduleTemplateController/currentOverride');
  }

  /** GET /api/appointmentScheduleTemplateController/dateOverrides */
  getDateOverrides(): Observable<AppointmentScheduleTemplateControllerDateOverridesView[]> {
    return this.http.get<AppointmentScheduleTemplateControllerDateOverridesView[]>('/api/appointmentScheduleTemplateController/dateOverrides');
  }

  /** POST /api/appointmentScheduleTemplateController/navigateToManageDateOverrides */
  navigateToManageDateOverrides(): Observable<void> {
    return this.http.post<void>('/api/appointmentScheduleTemplateController/navigateToManageDateOverrides', null);
  }

  /** POST /api/appointmentScheduleTemplateController/navigateToManageTemplates */
  navigateToManageTemplates(): Observable<void> {
    return this.http.post<void>('/api/appointmentScheduleTemplateController/navigateToManageTemplates', null);
  }

  /** GET /api/appointmentScheduleTemplateController/overrideTypes */
  getOverrideTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/appointmentScheduleTemplateController/overrideTypes');
  }

  /** GET /api/appointmentScheduleTemplateController/scheduleTypes */
  getScheduleTypes(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/appointmentScheduleTemplateController/scheduleTypes');
  }
}
