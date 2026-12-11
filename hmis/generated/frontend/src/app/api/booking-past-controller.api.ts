// Typed client of the REST endpoints that replace the JSF backing bean `bookingPastController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class BookingPastControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/bookingPastController/agentTotal */
  getAgentTotal(): Observable<number> {
    return this.http.get<number>('/api/bookingPastController/agentTotal');
  }

  /** GET /api/bookingPastController/agentTotalR */
  getAgentTotalR(): Observable<number> {
    return this.http.get<number>('/api/bookingPastController/agentTotalR');
  }

  /** GET /api/bookingPastController/date */
  getDate(): Observable<string> {
    return this.http.get<string>('/api/bookingPastController/date');
  }

  /** GET /api/bookingPastController/doctorTotal */
  getDoctorTotal(): Observable<number> {
    return this.http.get<number>('/api/bookingPastController/doctorTotal');
  }

  /** GET /api/bookingPastController/doctorTotalR */
  getDoctorTotalR(): Observable<number> {
    return this.http.get<number>('/api/bookingPastController/doctorTotalR');
  }

  /** GET /api/bookingPastController/hospitalTotal */
  getHospitalTotal(): Observable<number> {
    return this.http.get<number>('/api/bookingPastController/hospitalTotal');
  }

  /** GET /api/bookingPastController/hospitalTotalR */
  getHospitalTotalR(): Observable<number> {
    return this.http.get<number>('/api/bookingPastController/hospitalTotalR');
  }

  /** GET /api/bookingPastController/selectTextConsultant */
  getSelectTextConsultant(): Observable<string> {
    return this.http.get<string>('/api/bookingPastController/selectTextConsultant');
  }

  /** GET /api/bookingPastController/serialNo */
  getSerialNo(): Observable<number> {
    return this.http.get<number>('/api/bookingPastController/serialNo');
  }

  /** GET /api/bookingPastController/taxTotal */
  getTaxTotal(): Observable<number> {
    return this.http.get<number>('/api/bookingPastController/taxTotal');
  }

  /** GET /api/bookingPastController/taxTotalR */
  getTaxTotalR(): Observable<number> {
    return this.http.get<number>('/api/bookingPastController/taxTotalR');
  }
}
