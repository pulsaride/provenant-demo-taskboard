// Typed client of the REST endpoints that replace the JSF backing bean `inwardReservationController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppointmentStatus, InwardReservationControllerCurrentReservationDTOView, InwardReservationControllerFindReservationsRequest, InwardReservationControllerFindTheatreReservationsRequest } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class InwardReservationControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/inwardReservationController/calanderStatus */
  getCalanderStatus(): Observable<AppointmentStatus> {
    return this.http.get<AppointmentStatus>('/api/inwardReservationController/calanderStatus');
  }

  /** GET /api/inwardReservationController/currentReservationDTO */
  getCurrentReservationDTO(): Observable<InwardReservationControllerCurrentReservationDTOView> {
    return this.http.get<InwardReservationControllerCurrentReservationDTOView>('/api/inwardReservationController/currentReservationDTO');
  }

  /** POST /api/inwardReservationController/findReservations */
  findReservations(body: InwardReservationControllerFindReservationsRequest): Observable<void> {
    return this.http.post<void>('/api/inwardReservationController/findReservations', body);
  }

  /** POST /api/inwardReservationController/findTheatreReservations */
  findTheatreReservations(body: InwardReservationControllerFindTheatreReservationsRequest): Observable<void> {
    return this.http.post<void>('/api/inwardReservationController/findTheatreReservations', body);
  }

  /** GET /api/inwardReservationController/fromDate */
  getFromDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReservationController/fromDate');
  }

  /** POST /api/inwardReservationController/navigateToReservationCalendarFromMenu */
  navigateToReservationCalendarFromMenu(): Observable<void> {
    return this.http.post<void>('/api/inwardReservationController/navigateToReservationCalendarFromMenu', null);
  }

  /** POST /api/inwardReservationController/navigateToTheatreScheduleCalendar */
  navigateToTheatreScheduleCalendar(): Observable<void> {
    return this.http.post<void>('/api/inwardReservationController/navigateToTheatreScheduleCalendar', null);
  }

  /** GET /api/inwardReservationController/toDate */
  getToDate(): Observable<string> {
    return this.http.get<string>('/api/inwardReservationController/toDate');
  }
}
