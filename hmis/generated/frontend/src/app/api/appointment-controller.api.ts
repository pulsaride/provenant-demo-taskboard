// Typed client of the REST endpoints that replace the JSF backing bean `appointmentController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppointmentControllerReservationDTOsView, AppointmentStatus, InwardAppointmentCategory } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AppointmentControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/appointmentController/appointmentCategories */
  getAppointmentCategories(): Observable<Record<string, string>[]> {
    return this.http.get<Record<string, string>[]>('/api/appointmentController/appointmentCategories');
  }

  /** GET /api/appointmentController/appointmentCategory */
  getAppointmentCategory(): Observable<InwardAppointmentCategory> {
    return this.http.get<InwardAppointmentCategory>('/api/appointmentController/appointmentCategory');
  }

  /** GET /api/appointmentController/appointmentNo */
  getAppointmentNo(): Observable<string> {
    return this.http.get<string>('/api/appointmentController/appointmentNo');
  }

  /** GET /api/appointmentController/appointmentstatus */
  getAppointmentstatus(): Observable<AppointmentStatus> {
    return this.http.get<AppointmentStatus>('/api/appointmentController/appointmentstatus');
  }

  /** GET /api/appointmentController/comment */
  getComment(): Observable<string> {
    return this.http.get<string>('/api/appointmentController/comment');
  }

  /** GET /api/appointmentController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/appointmentController/fromDate');
  }

  /** POST /api/appointmentController/makeNull */
  makeNull(): Observable<void> {
    return this.http.post<void>('/api/appointmentController/makeNull', null);
  }

  /** POST /api/appointmentController/navigateToAppointmentAdminFromMenu */
  navigateToAppointmentAdminFromMenu(): Observable<void> {
    return this.http.post<void>('/api/appointmentController/navigateToAppointmentAdminFromMenu', null);
  }

  /** POST /api/appointmentController/navigateToInwardAppointmentFromMenu */
  navigateToInwardAppointmentFromMenu(): Observable<void> {
    return this.http.post<void>('/api/appointmentController/navigateToInwardAppointmentFromMenu', null);
  }

  /** POST /api/appointmentController/navigateToSearchAppointmentsListFromMenu */
  navigateToSearchAppointmentsListFromMenu(): Observable<void> {
    return this.http.post<void>('/api/appointmentController/navigateToSearchAppointmentsListFromMenu', null);
  }

  /** POST /api/appointmentController/onAppointmentCategoryChanged */
  onAppointmentCategoryChanged(body: InwardAppointmentCategory): Observable<void> {
    return this.http.post<void>('/api/appointmentController/onAppointmentCategoryChanged', body);
  }

  /** GET /api/appointmentController/patientDetailsEditable */
  getPatientDetailsEditable(): Observable<boolean> {
    return this.http.get<boolean>('/api/appointmentController/patientDetailsEditable');
  }

  /** GET /api/appointmentController/patientName */
  getPatientName(): Observable<string> {
    return this.http.get<string>('/api/appointmentController/patientName');
  }

  /** POST /api/appointmentController/prepareNewBill */
  prepareNewBill(): Observable<void> {
    return this.http.post<void>('/api/appointmentController/prepareNewBill', null);
  }

  /** GET /api/appointmentController/reservationDTOs */
  getReservationDTOs(): Observable<AppointmentControllerReservationDTOsView[]> {
    return this.http.get<AppointmentControllerReservationDTOsView[]>('/api/appointmentController/reservationDTOs');
  }

  /** GET /api/appointmentController/reservedFromDate */
  getReservedFromDate(): Observable<string> {
    return this.http.get<string>('/api/appointmentController/reservedFromDate');
  }

  /** GET /api/appointmentController/reservedToDate */
  getReservedToDate(): Observable<string> {
    return this.http.get<string>('/api/appointmentController/reservedToDate');
  }

  /** GET /api/appointmentController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/appointmentController/toDate');
  }
}
